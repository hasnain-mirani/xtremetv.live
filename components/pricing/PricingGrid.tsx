"use client";
import React from "react";
import PricingCard from "./PricingCard";
import { useCheckout } from "./useCheckout";
import type { Plan, PlanId } from "./types";

export interface PricingGridProps {
  plans?: Plan[];
}

const defaultPlans: Plan[] = [
  {
    id: "monthly",
    headline: "Monthly",
    subline: "7-day free trial, then billed monthly",
    priceDisplay: "— /mo",
    featureBullets: ["Live TV + VOD", "HD streams", "Cancel anytime"],
  },
  {
    id: "yearly",
    headline: "Yearly",
    subline: "7-day free trial, then billed yearly",
    priceDisplay: "— /yr",
    featureBullets: ["Save vs monthly", "Live TV + VOD", "Priority support"],
  },
];

const PricingGrid: React.FC<PricingGridProps> = ({ plans = defaultPlans }) => {
  const { loading, startTrial } = useCheckout();

  const handleStart = (plan: PlanId) => {
    void startTrial(plan);
  };

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {plans.map((plan) => (
        <PricingCard
          key={plan.id}
          plan={plan}
          onStart={handleStart}
          loading={loading === plan.id}
        />
      ))}
    </div>
  );
};

export default PricingGrid;
