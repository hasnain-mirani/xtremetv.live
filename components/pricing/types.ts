export type PlanId = "monthly" | "yearly";

export interface Plan {
  id: PlanId;
  headline: string;
  subline: string;
  priceDisplay?: string;
  featureBullets: string[];
}
