import { describe, it, expect } from "vitest";
import { filterChannels, filterVOD } from "@/utils/filters";
import { CHANNELS, VODS } from "@/data/channels";

describe("filterChannels", () => {
  it("returns all with empty search", () => {
    expect(filterChannels(CHANNELS, "").length).toBe(CHANNELS.length);
  });
  it("filters by name", () => {
    expect(filterChannels(CHANNELS, "Sports").length).toBeGreaterThan(0);
  });
  it("filters by category", () => {
    const r = filterChannels(CHANNELS, "", "News");
    expect(r.every(c => c.category === "News")).toBe(true);
  });
});

describe("filterVOD", () => {
  it("returns all with empty search", () => {
    expect(filterVOD(VODS, "").length).toBe(VODS.length);
  });
  it("filters by title", () => {
    const r = filterVOD(VODS, "Action");
    expect(r.length).toBeGreaterThan(0);
  });
  it("filters by genre", () => {
    const r = filterVOD(VODS, "", "Drama");
    expect(r.every(v => v.genre === "Drama")).toBe(true);
  });
});
