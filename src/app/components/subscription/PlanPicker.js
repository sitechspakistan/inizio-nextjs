"use client";

import Link from "next/link";
import { usePlan } from "./PlanContext";
import BillingSwitch from "./BillingSwitch";
import { CUSTOM_PLAN, DESIGN_SIZE, PLANS, checkoutHref, money, monthlyRate, perDesign, saving, yearlyTotal } from "./plans";

/** Hero card: choose designs per month and see the price straight away. */
export default function PlanPicker() {
  const { plan, setPlan, billing } = usePlan();
  const current = PLANS.find((p) => String(p.designs) === plan);

  return (
    <div className="iz-quote iz-qq iz-picker">
      <fieldset>
        <legend>How many designs do you need each month?</legend>
        <div className="iz-picker__options">
          {PLANS.map((p) => (
            <button
              key={p.designs}
              type="button"
              className="iz-chip"
              aria-pressed={plan === String(p.designs)}
              onClick={() => setPlan(String(p.designs))}
            >
              {p.designs}
            </button>
          ))}
          <button type="button" className="iz-chip" aria-pressed={plan === CUSTOM_PLAN} onClick={() => setPlan(CUSTOM_PLAN)}>
            100+
          </button>
        </div>
      </fieldset>

      <BillingSwitch />

      <div className="iz-picker__total" aria-live="polite">
        {current ? (
          <>
            <span className="iz-price__amount">
              {money(monthlyRate(current, billing))}
              <small> / month</small>
            </span>
            <span>
              {billing === "yearly" ? `${money(yearlyTotal(current))} billed once a year. ` : null}
              {money(perDesign(current, billing))} per design. Save {money(saving(current, billing))} a month compared with single orders*. Includes designs {DESIGN_SIZE}.
            </span>
          </>
        ) : (
          <>
            <span className="iz-price__amount">Custom price</span>
            <span>Tell us your volume and we’ll send you a quote.</span>
          </>
        )}
      </div>

      <Link href={current ? checkoutHref(current, billing) : "#subscribe"} className="iz-btn iz-btn--ink">
        {current ? `Choose ${current.designs} designs` : "Ask for a quote"}
      </Link>
    </div>
  );
}
