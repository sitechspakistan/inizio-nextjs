"use client";

import Link from "next/link";
import { usePlan } from "./PlanContext";
import BillingSwitch from "./BillingSwitch";
import SizeNote from "./SizeNote";
import { DESIGN_SIZE, PLANS, SINGLE_PRICE, checkoutHref, money, monthlyRate, perDesign, saving, yearlyTotal } from "./plans";

export default function PlanCards() {
  const { billing } = usePlan();
  const best = PLANS[PLANS.length - 1];

  return (
    <section id="plans" className="iz-root iz-container iz-section iz-pricing">
      <div className="iz-section-head iz-reveal">
        <span className="iz-eyebrow">Plans</span>
        <h2 className="iz-h2">Choose your plan</h2>
        <p>
          {money(perDesign(PLANS[0], billing))} per design on the smaller plans, down to {money(perDesign(best, billing))} when you order 100 a month.
        </p>
      </div>

      <BillingSwitch />

      <div className="iz-plans">
        {PLANS.map((p, i) => (
          <div key={p.designs} className={`iz-price iz-plan iz-reveal${p === best ? " iz-price--featured" : ""}`} style={{ "--d": i }}>
            <h3 className="iz-plan__name">
              <strong>{p.designs}</strong> designs
              <small>each {DESIGN_SIZE}</small>
            </h3>
            <div className="iz-plan__price">
              <span className="iz-price__amount">
                {money(monthlyRate(p, billing))}
                <small> / month</small>
              </span>
              {billing === "yearly" ? <span className="iz-plan__billed">{money(yearlyTotal(p))} billed yearly</span> : null}
              <span className="iz-plan__each">{money(perDesign(p, billing))} per design</span>
            </div>
            <span className="iz-plan__save">
              Save {money(saving(p, billing))} a month*
              {p === best ? <b>Lowest price per design</b> : null}
            </span>
            <Link
              href={checkoutHref(p, billing)}
              className={`iz-btn ${p === best ? "iz-btn--teal" : "iz-btn--outline"}`}
              aria-label={`Subscribe to ${p.designs} designs for ${billing === "yearly" ? `${money(yearlyTotal(p))} a year` : `${money(p.price)} a month`}`}
            >
              Subscribe
            </Link>
          </div>
        ))}
      </div>

      <SizeNote />

      <p className="iz-pricing__foot iz-reveal">
        Need more than 100 designs a month?{" "}
        <a href="#subscribe" className="iz-link">Ask for a custom plan</a>
        <br />
        <small>* Compared with our ${SINGLE_PRICE} single-order price for left chest and cap designs. Prices in USD.</small>
      </p>
    </section>
  );
}
