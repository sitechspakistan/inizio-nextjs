"use client";

import { usePlan } from "./PlanContext";
import { CUSTOM_PLAN, PLANS, perDesign, saving } from "./plans";

/** Hero card: choose designs per month and see the price straight away. */
export default function PlanPicker() {
  const { plan, setPlan } = usePlan();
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

      <div className="iz-picker__total" aria-live="polite">
        {current ? (
          <>
            <span className="iz-price__amount">
              ${current.price}
              <small> / month</small>
            </span>
            <span>
              {perDesign(current)} per design. Save ${saving(current)} a month compared with single orders*
            </span>
          </>
        ) : (
          <>
            <span className="iz-price__amount">Custom price</span>
            <span>Tell us your volume and we’ll send you a quote.</span>
          </>
        )}
      </div>

      <a href="#subscribe" className="iz-btn iz-btn--ink">
        {current ? `Choose ${current.designs} designs` : "Ask for a quote"}
      </a>
    </div>
  );
}
