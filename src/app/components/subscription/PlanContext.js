"use client";

import { createContext, useContext, useState } from "react";

const PlanContext = createContext(null);

/** Shares the chosen plan between the hero picker, the plan cards and the request form. */
export function PlanProvider({ children }) {
  const [plan, setPlan] = useState("30");
  return <PlanContext.Provider value={{ plan, setPlan }}>{children}</PlanContext.Provider>;
}

export const usePlan = () => useContext(PlanContext);
