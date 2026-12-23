"use client";

import { usePlan } from "./PlanContext";
import { CUSTOM_PLAN, PLANS, SINGLE_PRICE, perDesign, saving } from "./plans";

export default function PlanCards() {
  const { setPlan } = usePlan();
  const best = PLANS[PLANS.length - 1];

  return (
    <section id="plans" className="iz-root iz-container iz-section iz-pricing">
      <div className="iz-section-head iz-reveal">
        <h2 className="iz-h2">Choose your monthly plan</h2>
        <p>Pay $7 per design on the smaller plans, down to $6 when you order 100 a month.</p>
      </div>

      <div className="iz-plans">
        {PLANS.map((p, i) => (
          <div key={p.designs} className={`iz-price iz-plan iz-reveal${p === best ? " iz-price--featured" : ""}`} style={{ "--d": i }}>
            <h3 className="iz-plan__name">
              <strong>{p.designs}</strong> designs
            </h3>
            <div className="iz-plan__price">
              <span className="iz-price__amount">
                ${p.price}
                <small> / month</small>
              </span>
              <span className="iz-plan__each">{perDesign(p)} per design</span>
            </div>
            <span className="iz-plan__save">
              Save ${saving(p)} a month*
              {p === best ? <b>Lowest price per design</b> : null}
            </span>
            <a
              href="#subscribe"
              className={`iz-btn ${p === best ? "iz-btn--teal" : "iz-btn--outline"}`}
              aria-label={`Choose ${p.designs} designs for $${p.price} a month`}
              onClick={() => setPlan(String(p.designs))}
            >
              Choose plan
            </a>
          </div>
        ))}
      </div>

      <p className="iz-pricing__foot iz-reveal">
        Need more than 100 designs a month?{" "}
        <a href="#subscribe" className="iz-link" onClick={() => setPlan(CUSTOM_PLAN)}>Ask for a custom plan</a>
        <br />
        <small>* Compared with our ${SINGLE_PRICE} single-order price for left chest and cap designs. Prices in USD.</small>
      </p>
    </section>
  );
}
