// Carries the quick quote details over to the order form (client-side navigation keeps
// this module in memory), so names, emails and phones never appear in the page address.
let pending = null;

export function setPendingQuote(quote) {
  pending = quote;
}

export function peekPendingQuote() {
  return pending;
}

export function clearPendingQuote() {
  pending = null;
}
