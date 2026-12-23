"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { setPendingLogo, validateLogo } from "./pendingLogo";

/** Drop zone styled like a stitched patch. Opens the order form with the logo already attached. */
export default function LogoDrop() {
  const router = useRouter();
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState("");

  function submitLogo(file) {
    if (!file) return;
    const msg = validateLogo(file);
    setError(msg);
    if (msg) return;
    setPendingLogo(file);
    router.push("/place-an-order");
  }

  return (
    <div className="iz-logodrop">
      <label
        className={`iz-logodrop__zone${dragOver ? " is-over" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          submitLogo(e.dataTransfer.files?.[0]);
        }}
      >
        <svg className="iz-logodrop__stitch" aria-hidden="true">
          <rect width="100%" height="100%" rx="16" />
        </svg>
        <svg className="iz-logodrop__icon" aria-hidden="true" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 16V4" />
          <path d="M7 9l5-5 5 5" />
          <path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
        </svg>
        <strong>Drop your logo here</strong>
        <span className="iz-btn iz-btn--ink">Choose a file</span>
        <small>JPG, PNG, WEBP or PDF, up to 5 MB</small>
        <input
          type="file"
          accept=".jpg,.jpeg,.png,.webp,.pdf"
          onChange={(e) => {
            const file = e.target.files?.[0];
            e.target.value = "";
            submitLogo(file);
          }}
        />
      </label>
      {error && <p className="iz-quote__error" role="alert">{error}</p>}
    </div>
  );
}
