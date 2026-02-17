import { describe, it, expect } from "vitest";
import { DISCORD_INVITE_URL, MAX_DOWNLOADS, COOLDOWN_DAYS } from "../constants";

describe("constants", () => {
  it("should export DISCORD_INVITE_URL as a valid URL", () => {
    expect(DISCORD_INVITE_URL).toMatch(/^https:\/\//);
  });

  it("should export MAX_DOWNLOADS as a positive integer", () => {
    expect(MAX_DOWNLOADS).toBeGreaterThan(0);
    expect(Number.isInteger(MAX_DOWNLOADS)).toBe(true);
  });

  it("should export COOLDOWN_DAYS as a positive integer", () => {
    expect(COOLDOWN_DAYS).toBeGreaterThan(0);
    expect(Number.isInteger(COOLDOWN_DAYS)).toBe(true);
  });

  it("should have MAX_DOWNLOADS set to 5", () => {
    expect(MAX_DOWNLOADS).toBe(5);
  });

  it("should have COOLDOWN_DAYS set to 30", () => {
    expect(COOLDOWN_DAYS).toBe(30);
  });
});
