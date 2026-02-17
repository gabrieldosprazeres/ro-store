import { describe, it, expect } from "vitest";
import { cn, formatCurrency, formatDate, formatDateTime, slugify } from "../utils";

describe("cn", () => {
  it("should merge class names", () => {
    expect(cn("px-4", "py-2")).toBe("px-4 py-2");
  });

  it("should resolve tailwind conflicts (last wins)", () => {
    expect(cn("px-4", "px-8")).toBe("px-8");
  });

  it("should handle conditional classes", () => {
    expect(cn("base", false && "hidden", "extra")).toBe("base extra");
  });

  it("should handle empty inputs", () => {
    expect(cn()).toBe("");
  });
});

describe("formatCurrency", () => {
  it("should format cents to BRL currency", () => {
    const result = formatCurrency(10000);
    // Intl can use non-breaking space, normalize
    expect(result.replace(/\s/g, " ")).toBe("R$ 100,00");
  });

  it("should format zero correctly", () => {
    const result = formatCurrency(0);
    expect(result.replace(/\s/g, " ")).toBe("R$ 0,00");
  });

  it("should format cents properly", () => {
    const result = formatCurrency(199);
    expect(result.replace(/\s/g, " ")).toBe("R$ 1,99");
  });

  it("should format large values", () => {
    const result = formatCurrency(1500000);
    expect(result.replace(/\s/g, " ")).toContain("15.000,00");
  });
});

describe("formatDate", () => {
  it("should format date string to pt-BR format", () => {
    // Use ISO format with time to avoid timezone ambiguity
    const result = formatDate("2026-02-17T12:00:00");
    expect(result).toBe("17/02/2026");
  });

  it("should format Date object", () => {
    const result = formatDate(new Date(2026, 0, 1)); // Jan 1, 2026
    expect(result).toBe("01/01/2026");
  });
});

describe("formatDateTime", () => {
  it("should format date and time to pt-BR format", () => {
    const result = formatDateTime("2026-02-17T14:30:00Z");
    // Time depends on timezone, just verify the format pattern
    expect(result).toMatch(/\d{2}\/\d{2}\/\d{4}, \d{2}:\d{2}/);
  });
});

describe("slugify", () => {
  it("should convert to lowercase and replace spaces with hyphens", () => {
    expect(slugify("Hello World")).toBe("hello-world");
  });

  it("should remove accents", () => {
    expect(slugify("Módulo de Proteção")).toBe("modulo-de-protecao");
  });

  it("should remove special characters", () => {
    expect(slugify("Script NPC #1 (rAthena)")).toBe("script-npc-1-rathena");
  });

  it("should trim leading and trailing hyphens", () => {
    expect(slugify("--hello--")).toBe("hello");
  });

  it("should handle empty string", () => {
    expect(slugify("")).toBe("");
  });

  it("should collapse multiple hyphens into one", () => {
    expect(slugify("hello   world")).toBe("hello-world");
  });
});
