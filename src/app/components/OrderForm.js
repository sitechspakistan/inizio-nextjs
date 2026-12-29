"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { rememberOrder } from "@/lib/metaEvents";
import { peekPendingLogo, takePendingLogo, validateLogo } from "./ui/pendingLogo";
import { clearPendingQuote, peekPendingQuote } from "./ui/pendingQuote";

<<<<<<< Updated upstream
// Multipart POST to /api/order → /thank-you. `agents` fills the "Care of" list.
// Name / email / phone / type are pre-filled from the quick quote forms, or from the address (?type=…).
const ORDER_TYPES = ["Digitizing", "Vector Art", "Custom Patches"];
=======
<<<<<<< HEAD
// Same fields and endpoint as before: multipart POST to /api/order → /thank-you.
// Name / email / phone / type are pre-filled from the quick quote forms (?name=…&type=…).
const ORDER_TYPES = ["Digitizing", "Vector Art", "Custom Patches", "Caps"];
const CARE_OF = ["Muhammad", "Sam Miller", "James baldwin", "Stuart Fountain", "Sam Marcus", "Aiden gray", "John Reed", "Henry Clark"];
=======
// Multipart POST to /api/order → /thank-you. `agents` fills the "Care of" list.
// Name / email / phone / type are pre-filled from the quick quote forms, or from the address (?type=…).
const ORDER_TYPES = ["Digitizing", "Vector Art", "Custom Patches"];
>>>>>>> 27bd2e0ae296fa3ea01eebb070b0280ce28aa834
>>>>>>> Stashed changes

export default function OrderForm({ agents = [] }) {
  const searchParams = useSearchParams();
  const [quote] = useState(peekPendingQuote);
  const prefill = (key) => quote?.[key] || searchParams.get(key) || "";
  const typeParam = prefill("type");
  const [orderType, setOrderType] = useState(ORDER_TYPES.includes(typeParam) ? typeParam : ORDER_TYPES[0]);
  const [fileName, setFileName] = useState(() => peekPendingLogo()?.name || "");
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const fileRef = useRef(null);
  const submissionRef = useRef(null);

  // Attach a logo dropped in the "Upload a logo" banner on another page.
  useEffect(() => {
    clearPendingQuote();
    const file = takePendingLogo();
    if (!file || !fileRef.current) return;
    const transfer = new DataTransfer();
    transfer.items.add(file);
    fileRef.current.files = transfer.files;
  }, []);

  function onFileChange(e) {
    const file = e.target.files?.[0];
    setFileName(file ? file.name : "");
    setError(file ? validateLogo(file) : "");
  }

  function onDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (!files?.length || !fileRef.current) return;
    fileRef.current.files = files;
    setFileName(files[0].name);
    setError(validateLogo(files[0]));
  }

  function onSubmit(e) {
    const file = fileRef.current?.files?.[0];
    // Blank caps have no design to upload.
    const msg = !file && orderType === "Caps" ? "" : validateLogo(file);
    if (msg) {
      e.preventDefault();
      setError(msg);
      return;
    }
    submissionRef.current.value = crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`; // lets the server spot a repeated send
    rememberOrder(submissionRef.current.value, orderType);
    setError("");
    setLoading(true);
  }

  return (
    <section className="iz-root iz-soft">
      <div className="iz-container iz-section iz-order">
        <form
          className="iz-quote"
          action="/api/order"
          method="POST"
          encType="multipart/form-data"
          onSubmit={onSubmit}
          aria-label="Place an order"
        >
          <input ref={submissionRef} type="hidden" name="submission_id" />
          <div className="iz-quote__head">
            <h2>Order details</h2>
            <span className="iz-badge-yellow">Instant Reply</span>
          </div>

          <div className="iz-fields">
            <label className="iz-field">
              Name
              <input type="text" name="name" placeholder="Your name" autoComplete="name" required defaultValue={prefill("name")} />
            </label>
            <label className="iz-field">
              Email
              <input type="email" name="email" placeholder="you@company.com" autoComplete="email" required defaultValue={prefill("email")} />
            </label>
            <label className="iz-field">
              Phone
              <input type="tel" name="phone" placeholder="Your phone" autoComplete="tel" required defaultValue={prefill("phone")} />
            </label>
            {agents.length > 0 && (
              <label className="iz-field">
                Care of
                <span className="iz-select">
                <select name="care_of" defaultValue="">
                  <option value="">Select (optional)</option>
                  {agents.map((a) => (
                    <option key={a.id} value={a.id}>{a.name}</option>
                  ))}
                </select>
                </span>
              </label>
            )}
          </div>

          <fieldset>
            <legend>Order type</legend>
            <input type="hidden" name="order_type" value={orderType} />
            <div className="iz-chips">
              {ORDER_TYPES.map((t) => (
                <button key={t} type="button" className="iz-chip" aria-pressed={orderType === t} onClick={() => setOrderType(t)}>
                  {t}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="iz-field">
            Message
            <textarea name="message" rows="5" placeholder={orderType === "Caps" ? "Blank or embroidered, cap style, color, quantity, deadline…" : "Size, fabric, placement, colors, file format, deadline…"} required />
          </label>

          <label className="iz-field">
            {orderType === "Caps" ? "Upload your design (not needed for blank caps)" : "Upload your design"}
            <span
              className={`iz-drop${dragOver ? " is-over" : ""}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={onDrop}
            >
              <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#00737C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 16V4" />
                <path d="M7 9l5-5 5 5" />
                <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
              </svg>
              {fileName ? (
                <span className="iz-drop__file">{fileName}</span>
              ) : (
                <span>
                  Drop JPG, PNG, WEBP or PDF · or <u>browse</u>
                </span>
              )}
              <span style={{ fontSize: 12 }}>Max 5 MB</span>
              <input ref={fileRef} type="file" name="file" accept=".jpg,.jpeg,.png,.webp,.pdf" onChange={onFileChange} />
            </span>
          </label>

          {error && <p className="iz-quote__error" role="alert">{error}</p>}

          <button type="submit" className="iz-quote__submit" disabled={loading}>
            {loading ? "Sending…" : "Order now →"}
          </button>
          <p className="iz-quote__note">Pay with PayPal, card, Apple Pay, AMEX or wire. Your first order is free.</p>
        </form>

        <aside className="iz-order__aside">
          <ol className="iz-steps-light">
            <li><span><strong>Send your artwork</strong>Any JPG, PNG or PDF, even a phone photo.</span></li>
            <li><span><strong>Get your quote</strong>We reply with price and stitch count, usually within minutes.</span></li>
            <li><span><strong>Receive your file</strong>Machine-ready in 4–5 hours, or about 3 hours for rush jobs.</span></li>
          </ol>
          <div className="iz-card-ink">
            <strong>Need help with your order?</strong>
            <span>Our team is available 24/7.</span>
            <a href="mailto:orders@iniziosolutions.com">orders@iniziosolutions.com</a>
            <a href="tel:+13027791338">+1 (302) 779-1338</a>
          </div>
        </aside>
      </div>
    </section>
  );
}
