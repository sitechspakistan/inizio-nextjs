// Carries a logo picked in the "Upload a logo" banner over to the order form
// (client-side navigation keeps this module in memory). Nothing is uploaded here.
import { ORDER_ERRORS } from "@/lib/orderErrors";

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "application/pdf"];
const MAX_FILE_SIZE = 5 * 1024 * 1024; // keep in sync with /api/order

let pending = null;

/** Error text for a chosen file, or "" when it can be sent. */
export function validateLogo(file) {
  if (!file) return "Please upload your design.";
  if (!ALLOWED_TYPES.includes(file.type)) return ORDER_ERRORS.type;
  if (file.size > MAX_FILE_SIZE) return ORDER_ERRORS.size;
  return "";
}

export function setPendingLogo(file) {
  pending = file;
}

export function peekPendingLogo() {
  return pending;
}

export function takePendingLogo() {
  const file = pending;
  pending = null;
  return file;
}
