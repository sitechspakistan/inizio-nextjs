import { randomUUID } from "node:crypto";
import { escapeHtml, isEmail, sendMail } from "@/lib/mail";
import { getAgents, portal, portalReady } from "@/lib/portal";

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const SERVICES = { Digitizing: "digitizing", "Vector Art": "vector", "Custom Patches": "patches" };
const CAPS = "Caps";
const EMAIL_ONLY = [CAPS, "Custom Embroidery"]; // the portal has no service for these yet, so they are only emailed

/** Reads the file's first bytes, because its name and the type the browser reports can both be wrong. "" when not accepted. */
async function realType(file) {
  const start = Buffer.from(await file.slice(0, 1024).arrayBuffer());
  if (start.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "image/jpeg";
  if (start.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (start.toString("latin1", 0, 4) === "RIFF" && start.toString("latin1", 8, 12) === "WEBP") return "image/webp";
  if (start.includes("%PDF-")) return "application/pdf";
  return "";
}

/** Sends the customer to the order form, which shows the matching message from src/lib/orderErrors.js. */
const refuse = (error, orderType = "") =>
  new Response(null, { status: 303, headers: { Location: `/place-an-order?${new URLSearchParams({ error, type: orderType })}` } });

/** Saves the order in the portal, which also emails the customer their login details. Returns the order number. */
async function saveInPortal(order, key) {
  const form = new FormData();
  form.set("name", order.name);
  form.set("email", order.email);
  form.set("phone", order.phone);
  form.set("service", SERVICES[order.orderType]);
  form.set("design_name", order.file.name.replace(/\.[^.]+$/, "").slice(0, 191) || "Website order");
  form.set("message", order.message);
  if (order.agent) form.set("care_of", String(order.agent.id));
  form.append("artwork[]", order.file, order.file.name);

  const send = () => portal("/orders", { method: "POST", headers: { "Idempotency-Key": key }, body: form });
  try {
    return (await send()).order_number;
  } catch (error) {
    if (error.status && error.status < 500) throw error;
    return (await send()).order_number; // the same key, so a retry can't create a second order
  }
}

// Orders from /place-an-order and the home page: saved in the portal and emailed to the team.
// The order only fails for the customer when both of them fail.
export async function POST(req) {
  let formData;
  try {
    formData = await req.formData();
  } catch {
    return refuse("missing");
  }

  const field = (key, max) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  };

  const order = {
    name: field("name", 150),
    email: field("email", 191),
    phone: field("phone", 40),
    orderType: field("order_type", 40),
    message: field("message", 5000),
    file: formData.get("file"),
  };

  const isCaps = order.orderType === CAPS;
  const emailOnly = EMAIL_ONLY.includes(order.orderType);
  // An empty file field arrives as a zero-byte file. Blank caps have no design, so only Caps may skip it.
  const hasFile = order.file instanceof File && order.file.size > 0;

  if (!order.name || !isEmail(order.email) || !order.phone || !(emailOnly || SERVICES[order.orderType]) || !order.message || !(hasFile || isCaps)) {
    return refuse("missing", order.orderType);
  }
  if (hasFile) {
    if (order.file.size > MAX_FILE_SIZE) return refuse("size", order.orderType);
    const type = await realType(order.file);
    if (!type) return refuse("type", order.orderType);
    if (type !== order.file.type) order.file = new File([order.file], order.file.name, { type });
  }

  const careOf = field("care_of", 20);
  if (careOf) order.agent = (await getAgents()).find((a) => String(a.id) === careOf);

  let orderNumber = "";
  let problem = "The portal is not connected (PORTAL_API_URL or PORTAL_API_KEY is missing).";
  if (emailOnly) {
    problem = `${order.orderType} orders are sent by email only.`;
  } else if (portalReady()) {
    try {
      orderNumber = await saveInPortal(order, field("submission_id", 100) || randomUUID());
    } catch (error) {
      console.error("PORTAL ORDER ERROR:", error);
      problem = error.message;
    }
  }

  let emailed = true;
  try {
    await sendMail({
      to: process.env.EMAIL_TO,
      replyTo: order.email,
      subject: emailOnly ? `New Order – ${order.orderType}` : orderNumber ? `New Order ${orderNumber} – ${order.orderType}` : `New Order (add to portal by hand) – ${order.orderType}`,
      html: `
        <h3>New Order Submission</h3>
        ${orderNumber
          ? `<p>Saved in the portal as <strong>${escapeHtml(orderNumber)}</strong>.</p>`
          : emailOnly ? `<p>${problem} It is not in the portal.</p>`
          : `<p><strong>This order was not confirmed by the portal.</strong> Check there first, then add it by hand if it is missing. Reason: ${escapeHtml(problem)}</p>`}
        <p><strong>Name:</strong> ${escapeHtml(order.name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(order.email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(order.phone)}</p>
        <p><strong>Care Of:</strong> ${escapeHtml(order.agent?.name || "Not chosen")}</p>
        <p><strong>Order Type:</strong> ${escapeHtml(order.orderType)}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(order.message).replace(/\n/g, "<br>")}</p>
      `,
      attachments: hasFile
        ? [{ filename: order.file.name, content: Buffer.from(await order.file.arrayBuffer()), contentType: order.file.type }]
        : [],
    });
  } catch (error) {
    console.error("ORDER EMAIL ERROR:", error);
    emailed = false;
  }

  if (!orderNumber && !emailed) {
    return refuse("failed", order.orderType);
  }
  return new Response(null, { status: 303, headers: { Location: "/thank-you" } });
}
