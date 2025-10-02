import { describe, it, expect } from "vitest";
import { isEntitled, trialAllowedOnce } from "@/utils/subscription";

describe("isEntitled", () => {
  it("grants access for active", () => {
    expect(isEntitled("active")).toBe(true);
  });
  it("grants access for trialing", () => {
    expect(isEntitled("trialing")).toBe(true);
  });
  it("denies access for unpaid/past_due/canceled/null", () => {
    expect(isEntitled("unpaid")).toBe(false);
    expect(isEntitled("past_due")).toBe(false);
    expect(isEntitled("canceled")).toBe(false);
    expect(isEntitled(null)).toBe(false);
    expect(isEntitled(undefined)).toBe(false);
  });
});

describe("trialAllowedOnce", () => {
  it("allows when never used and trialDays > 0", () => {
    expect(trialAllowedOnce(false, 7)).toBe(true);
  });
  it("blocks when already used", () => {
    expect(trialAllowedOnce(true, 7)).toBe(false);
  });
  it("blocks when trialDays is 0", () => {
    expect(trialAllowedOnce(false, 0)).toBe(false);
  });
});
