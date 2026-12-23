import nodemailer from "nodemailer";
import { planLabel } from "@/app/components/subscription/plans";

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export async function POST(req) {
  let formData;
  try {
    formData = await req.formData();
  } catch {
    return Response.json({ error: "Invalid form data" }, { status: 400 });
  }

  const field = (key, max) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  };

  const name = field("name", 120);
  const company = field("company", 120);
  const email = field("email", 200);
  const phone = field("phone", 40);
  const message = field("message", 3000);
  const billing = field("billing", 10) === "yearly" ? "yearly" : "monthly";
  const plan = planLabel(field("plan", 20), billing);

  if (!plan || !name || !phone || !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email)) {
    return Response.json({ error: "Missing or invalid fields" }, { status: 400 });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: Number(process.env.EMAIL_PORT),
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Inizio Solutions" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO,
      replyTo: email,
      subject: `New Subscription Request – ${plan}`,
      html: `
        <h3>New Subscription Request</h3>
        <p><strong>Plan:</strong> ${escapeHtml(plan)}</p>
        <p><strong>Billing:</strong> ${billing === "yearly" ? "Yearly" : "Monthly"}</p>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Company:</strong> ${escapeHtml(company || "Not given")}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>
        <p><strong>Usually orders:</strong></p>
        <p>${escapeHtml(message || "Not given").replace(/\n/g, "<br>")}</p>
      `,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("SUBSCRIPTION API ERROR:", error);
    return Response.json({ error: "Request could not be sent" }, { status: 500 });
  }
}
