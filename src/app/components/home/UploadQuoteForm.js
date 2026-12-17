"use client";

import { useEffect, useRef, useState } from "react";

// Same fields and endpoint as the /place-an-order form (src/app/components/OrderForm.js):
// multipart POST to /api/order, which emails the order and redirects to /thank-you.
const ORDER_TYPES = [
  { label: "Digitizing", value: "Digitizing" },
  { label: "Vector Art", value: "Vector Art" },
  { label: "Patches", value: "Custom Patches" },
];

const CARE_OF = ["Muhammad", "Sam Miller", "James baldwin", "Stuart Fountain", "Sam Marcus", "Aiden gray", "John Reed", "Henry Clark"];

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // keep in sync with /api/order

export default function UploadQuoteForm({
  id = "quote",
  title = "Get a free quote",
  submitLabel = "Get my free quote →",
  defaultType = "",
  badge = "Instant Reply",
  note = "No account needed. Pay with PayPal, card, Apple Pay, AMEX or wire.",
  uploadFirst = false,
}) {
  const [orderType, setOrderType] = useState(defaultType || ORDER_TYPES[0].value);
  const [fileName, setFileName] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState("");
  const fileRef = useRef(null);

  const previewRef = useRef("");

  // Thumbnail of the chosen image (upload-first layout only).
  useEffect(() => () => previewRef.current && URL.revokeObjectURL(previewRef.current), []);

  function pickFile(file) {
    setFileName(file ? file.name : "");
    const msg = file ? validateFile(file) : "";
    setError(msg);
    const isImage = file && !msg && file.type.startsWith("image/");
    if (previewRef.current) URL.revokeObjectURL(previewRef.current);
    previewRef.current = uploadFirst && isImage ? URL.createObjectURL(file) : "";
    setPreview(previewRef.current);
  }

  function validateFile(file) {
    if (!file) return "Please upload your design.";
    if (!ALLOWED_TYPES.includes(file.type)) return "Please upload a JPG, PNG, WEBP or PDF file.";
    if (file.size > MAX_FILE_SIZE) return "File is too large. Max size is 5 MB.";
    return "";
  }

  function onFileChange(e) {
    pickFile(e.target.files?.[0]);
  }

  function onDrop(e) {
    e.preventDefault();
    setDragOver(false);
    const files = e.dataTransfer.files;
    if (!files?.length || !fileRef.current) return;
    fileRef.current.files = files;
    pickFile(files[0]);
  }

  function onSubmit(e) {
    const msg = validateFile(fileRef.current?.files?.[0]);
    if (msg) {
      e.preventDefault();
      setError(msg);
      return;
    }
    setError("");
    setLoading(true); // native submit continues to /api/order → /thank-you
  }

  const uploadField = (
    <label className={`iz-field${uploadFirst ? " iz-field--upload-first" : ""}`}>
      Upload your design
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
        {preview ? <img className="iz-drop__preview" src={preview} alt="Preview of your uploaded design" /> : null}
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
  );

  return (
    <form
      id={id}
      className="iz-quote"
      aria-label={title}
      action="/api/order"
      method="POST"
      encType="multipart/form-data"
      onSubmit={onSubmit}
    >
      <div className="iz-quote__head">
        <h2>{title}</h2>
        <span className="iz-badge-yellow">{badge}</span>
      </div>

      {uploadFirst && uploadField}

      <div className="iz-fields">
        <label className="iz-field">
          Name
          <input type="text" name="name" placeholder="Your name" autoComplete="name" required />
        </label>
        <label className="iz-field">
          Email
          <input type="email" name="email" placeholder="you@company.com" autoComplete="email" required />
        </label>
        <label className="iz-field">
          Phone
          <input type="tel" name="phone" placeholder="Your phone" autoComplete="tel" required />
        </label>
        <label className="iz-field">
          Care of
          <span className="iz-select">
          <select name="care_of" defaultValue="Care of">
            <option value="Care of">Select (optional)</option>
            {CARE_OF.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          </span>
        </label>
      </div>

      <fieldset>
        <legend>What do you need?</legend>
        <input type="hidden" name="order_type" value={orderType} />
        <div className="iz-chips">
          {ORDER_TYPES.map((t) => (
            <button
              key={t.value}
              type="button"
              className="iz-chip"
              aria-pressed={orderType === t.value}
              onClick={() => setOrderType(t.value)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="iz-field">
        Details
        <textarea name="message" rows="2" placeholder="Size, fabric, placement, colors, deadline…" required />
      </label>

      {!uploadFirst && uploadField}

      {error && <p className="iz-quote__error" role="alert">{error}</p>}

      <button type="submit" className="iz-quote__submit" disabled={loading}>
        {loading ? "Sending…" : submitLabel}
      </button>
      <p className="iz-quote__note">{note}</p>
    </form>
  );
}
