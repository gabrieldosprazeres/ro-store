import { describe, it, expect, vi, beforeEach } from "vitest";

describe("validateEnv", () => {
  const validEnv = {
    NEXT_PUBLIC_SUPABASE_URL: "https://abc.supabase.co",
    NEXT_PUBLIC_SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.test",
    SUPABASE_SERVICE_ROLE_KEY: "service-role-key-value",
    ASAAS_API_KEY: "asaas-api-key",
    ASAAS_WEBHOOK_TOKEN: "webhook-token",
    ASAAS_ENVIRONMENT: "sandbox",
    RESEND_API_KEY: "re_test_key",
    RESEND_FROM_EMAIL: "noreply@rostore.com.br",
    NEXT_PUBLIC_APP_URL: "https://rostore.com.br",
  };

  beforeEach(() => {
    vi.unstubAllEnvs();
  });

  it("should accept valid environment variables", async () => {
    for (const [key, value] of Object.entries(validEnv)) {
      vi.stubEnv(key, value);
    }

    const { validateEnv } = await import("../env");
    expect(() => validateEnv()).not.toThrow();
  });

  it("should throw on missing required variable", async () => {
    // Set all except one
    const { SUPABASE_SERVICE_ROLE_KEY: _, ...partial } = validEnv;
    for (const [key, value] of Object.entries(partial)) {
      vi.stubEnv(key, value);
    }

    // Re-import to get fresh module
    vi.resetModules();
    const { validateEnv } = await import("../env");
    expect(() => validateEnv()).toThrow("Invalid environment variables");
  });

  it("should throw on invalid URL format", async () => {
    for (const [key, value] of Object.entries(validEnv)) {
      vi.stubEnv(key, value);
    }
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "not-a-url");

    vi.resetModules();
    const { validateEnv } = await import("../env");
    expect(() => validateEnv()).toThrow("Invalid environment variables");
  });

  it("should throw on invalid ASAAS_ENVIRONMENT value", async () => {
    for (const [key, value] of Object.entries(validEnv)) {
      vi.stubEnv(key, value);
    }
    vi.stubEnv("ASAAS_ENVIRONMENT", "staging");

    vi.resetModules();
    const { validateEnv } = await import("../env");
    expect(() => validateEnv()).toThrow("Invalid environment variables");
  });

  it("should accept production as ASAAS_ENVIRONMENT", async () => {
    for (const [key, value] of Object.entries(validEnv)) {
      vi.stubEnv(key, value);
    }
    vi.stubEnv("ASAAS_ENVIRONMENT", "production");

    vi.resetModules();
    const { validateEnv } = await import("../env");
    expect(() => validateEnv()).not.toThrow();
  });
});
