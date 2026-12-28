"use client";

import { createContext, useContext, useState } from "react";

const PlanContext = createContext(null);

/** Shares the chosen plan and billing period between the hero picker, the plan cards and the checkout. */
export function PlanProvider({ children, initialPlan = "30", initialBilling = "monthly" }) {
  const [plan, setPlan] = useState(initialPlan);
  const [billing, setBilling] = useState(initialBilling); // "monthly" | "yearly"
  return <PlanContext.Provider value={{ plan, setPlan, billing, setBilling }}>{children}</PlanContext.Provider>;
}

export const usePlan = () => useContext(PlanContext);
