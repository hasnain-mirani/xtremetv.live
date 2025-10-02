export type SubStatus =
  | "trialing"
  | "active"
  | "past_due"
  | "canceled"
  | "incomplete"
  | "incomplete_expired"
  | "unpaid"
  | "paused"
  | null
  | undefined;

export function isEntitled(status: SubStatus): boolean {
  return status === "trialing" || status === "active";
}

export function trialAllowedOnce(trialUsed: boolean | undefined, trialDays: number): boolean {
  return !trialUsed && Number.isFinite(trialDays) && trialDays > 0;
}
