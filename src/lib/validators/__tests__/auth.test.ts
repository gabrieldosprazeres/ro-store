import { describe, it, expect } from "vitest";
import { cpfSchema, profileSchema } from "../auth";

describe("cpfSchema", () => {
  // Valid CPFs for testing (generated, not real)
  const validCpfs = [
    "529.982.247-25",
    "52998224725",
    "111.444.777-35",
    "11144477735",
  ];

  it.each(validCpfs)(
    "should accept valid CPF: %s",
    (cpf) => {
      const result = cpfSchema.safeParse(cpf);
      expect(result.success).toBe(true);
    }
  );

  it("should strip formatting and return only digits", () => {
    const result = cpfSchema.safeParse("529.982.247-25");
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toBe("52998224725");
    }
  });

  it("should reject CPF with all same digits (11111111111)", () => {
    const allSameDigits = [
      "00000000000",
      "11111111111",
      "22222222222",
      "33333333333",
      "44444444444",
      "55555555555",
      "66666666666",
      "77777777777",
      "88888888888",
      "99999999999",
    ];

    for (const cpf of allSameDigits) {
      const result = cpfSchema.safeParse(cpf);
      expect(result.success).toBe(false);
    }
  });

  it("should reject CPF with wrong check digits", () => {
    const result = cpfSchema.safeParse("529.982.247-26"); // last digit wrong
    expect(result.success).toBe(false);
  });

  it("should reject CPF with less than 11 digits", () => {
    const result = cpfSchema.safeParse("123456789");
    expect(result.success).toBe(false);
  });

  it("should reject CPF with more than 11 digits", () => {
    const result = cpfSchema.safeParse("123456789012");
    expect(result.success).toBe(false);
  });

  it("should reject empty string", () => {
    const result = cpfSchema.safeParse("");
    expect(result.success).toBe(false);
  });

  it("should reject non-numeric string", () => {
    const result = cpfSchema.safeParse("abcdefghijk");
    expect(result.success).toBe(false);
  });
});

describe("profileSchema", () => {
  it("should accept valid profile data with CPF", () => {
    const result = profileSchema.safeParse({ cpf: "529.982.247-25" });
    expect(result.success).toBe(true);
  });

  it("should reject profile without CPF", () => {
    const result = profileSchema.safeParse({});
    expect(result.success).toBe(false);
  });

  it("should reject profile with invalid CPF", () => {
    const result = profileSchema.safeParse({ cpf: "000.000.000-00" });
    expect(result.success).toBe(false);
  });
});
