"use client";

import { createContext, useContext, useState } from "react";

const PlanContext = createContext(null);

/** Shares the chosen plan and billing period between the hero picker, the plan cards and the request form. */
export function PlanProvider({ children }) {
  const [plan, setPlan] = useState("30");
  const [billing, setBilling] = useState("monthly"); // "monthly" | "yearly"
  return <PlanContext.Provider value={{ plan, setPlan, billing, setBilling }}>{children}</PlanContext.Provider>;
}

export const usePlan = () => useContext(PlanContext);
