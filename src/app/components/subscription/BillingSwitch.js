"use client";

import { usePlan } from "./PlanContext";
import { YEARLY_DISCOUNT_PERCENT } from "./plans";

/** Monthly / yearly switch. Every copy on the page shares the same state. */
export default function BillingSwitch() {
  const { billing, setBilling } = usePlan();
  const yearly = billing === "yearly";

  return (
    <div className="iz-billing">
      <span className={yearly ? "" : "is-on"} onClick={() => setBilling("monthly")}>Monthly</span>
      <button
        type="button"
        role="switch"
        aria-checked={yearly}
        aria-label={`Yearly billing, save ${YEARLY_DISCOUNT_PERCENT}%`}
        className="iz-billing__switch"
        onClick={() => setBilling(yearly ? "monthly" : "yearly")}
      />
      <span className={yearly ? "is-on" : ""} onClick={() => setBilling("yearly")}>Yearly</span>
      <span className="iz-badge-yellow">Save {YEARLY_DISCOUNT_PERCENT}%</span>
    </div>
  );
}
