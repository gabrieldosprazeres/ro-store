import { verifyWebhookToken, parseWebhookEvent } from "../webhooks";

describe("verifyWebhookToken", () => {
  const originalEnv = process.env.ASAAS_WEBHOOK_TOKEN;

  beforeEach(() => {
    process.env.ASAAS_WEBHOOK_TOKEN = "test-secret-token";
  });

  afterEach(() => {
    process.env.ASAAS_WEBHOOK_TOKEN = originalEnv;
  });

  it("should return true for valid token", () => {
    expect(verifyWebhookToken("test-secret-token")).toBe(true);
  });

  it("should return false for invalid token", () => {
    expect(verifyWebhookToken("wrong-token")).toBe(false);
  });

  it("should return false for null token", () => {
    expect(verifyWebhookToken(null)).toBe(false);
  });

  it("should return false for empty string token", () => {
    expect(verifyWebhookToken("")).toBe(false);
  });
});

describe("parseWebhookEvent", () => {
  it("should parse valid webhook event", () => {
    const body = {
      event: "PAYMENT_RECEIVED",
      payment: {
        id: "pay_123",
        status: "RECEIVED",
        value: 49.9,
        externalReference: "user-1:product-1",
      },
    };

    const result = parseWebhookEvent(body);
    expect(result).not.toBeNull();
    expect(result!.event).toBe("PAYMENT_RECEIVED");
    expect(result!.payment.id).toBe("pay_123");
  });

  it("should return null for missing event field", () => {
    const body = {
      payment: { id: "pay_123", status: "RECEIVED", value: 49.9, externalReference: "" },
    };
    expect(parseWebhookEvent(body)).toBeNull();
  });

  it("should return null for missing payment.id", () => {
    const body = {
      event: "PAYMENT_RECEIVED",
      payment: { status: "RECEIVED", value: 49.9, externalReference: "" },
    };
    expect(parseWebhookEvent(body)).toBeNull();
  });

  it("should return null for null body", () => {
    expect(parseWebhookEvent(null)).toBeNull();
  });

  it("should return null for undefined body", () => {
    expect(parseWebhookEvent(undefined)).toBeNull();
  });
});
