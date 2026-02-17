import { checkoutSchema } from "../checkout";

describe("checkoutSchema", () => {
  const validData = {
    productSlug: "custom-warper-npc",
    customerName: "Gabriel Silva",
    cpf: "529.982.247-25",
    termsAccepted: true,
  };

  it("should accept valid checkout data", () => {
    const result = checkoutSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it("should reject empty product slug", () => {
    const result = checkoutSchema.safeParse({ ...validData, productSlug: "" });
    expect(result.success).toBe(false);
  });

  it("should reject short customer name", () => {
    const result = checkoutSchema.safeParse({
      ...validData,
      customerName: "Ab",
    });
    expect(result.success).toBe(false);
  });

  it("should reject name longer than 100 characters", () => {
    const result = checkoutSchema.safeParse({
      ...validData,
      customerName: "A".repeat(101),
    });
    expect(result.success).toBe(false);
  });

  it("should reject invalid CPF", () => {
    const result = checkoutSchema.safeParse({
      ...validData,
      cpf: "000.000.000-00",
    });
    expect(result.success).toBe(false);
  });

  it("should strip CPF formatting via transform", () => {
    const result = checkoutSchema.safeParse(validData);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.cpf).toBe("52998224725");
    }
  });

  it("should reject when terms not accepted", () => {
    const result = checkoutSchema.safeParse({
      ...validData,
      termsAccepted: false,
    });
    expect(result.success).toBe(false);
  });

  it("should show custom error message for terms", () => {
    const result = checkoutSchema.safeParse({
      ...validData,
      termsAccepted: false,
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      const termsError = result.error.issues.find(
        (i) => i.path[0] === "termsAccepted"
      );
      expect(termsError?.message).toBe(
        "Você precisa aceitar os termos de uso"
      );
    }
  });
});
