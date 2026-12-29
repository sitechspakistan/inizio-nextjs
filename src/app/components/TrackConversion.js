"use client";

import { useEffect } from "react";
import { trackOrder, trackPurchase } from "@/lib/metaEvents";

/** Reports a paid subscription when `paymentId` is given, otherwise the order that was just sent. */
export default function TrackConversion({ paymentId, cents }) {
  useEffect(() => {
    if (paymentId) trackPurchase(paymentId, cents);
    else trackOrder();
  }, [paymentId, cents]);
  return null;
}
