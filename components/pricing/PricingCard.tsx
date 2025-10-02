"use client";
import React from "react";
import CTAButton from "@/components/common/CTAButton";
import type { Plan, PlanId } from "./types";

export interface PricingCardProps {
  plan: Plan;
  onStart: (plan: PlanId) => void;
  loading: boolean;
}

const PricingCard: React.FC<PricingCardProps> = ({ plan, onStart, loading }) => {
  return (
    <div className="rounded-2xl border p-6 space-y-3">
      <h3 className="text-xl font-semibold">{plan.headline}</h3>
      <p className="text-sm text-gray-500">{plan.subline}</p>
      {plan.priceDisplay && <p className="text-2xl font-bold">{plan.priceDisplay}</p>}

      <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
        {plan.featureBullets.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>

      <CTAButton
        loading={loading}
        onClick={() => onStart(plan.id)}
        className="w-full mt-2"
        aria-label={`Start ${plan.id} plan with free trial`}
      >
        Start 7-Day Free Trial
      </CTAButton>
    </div>
  );
};

export default PricingCard;
