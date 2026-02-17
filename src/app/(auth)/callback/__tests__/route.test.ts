import { describe, it, expect, vi, beforeEach } from "vitest";

const mockExchangeCodeForSession = vi.fn();

vi.mock("@/lib/supabase/server", () => ({
  createClient: () =>
    Promise.resolve({
      auth: {
        exchangeCodeForSession: mockExchangeCodeForSession,
      },
    }),
}));

describe("OAuth callback route", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  async function callGET(url: string) {
    // Import after mock is set up
    const { GET } = await import("../route");
    return GET(new Request(url));
  }

  it("should redirect to /products on successful auth", async () => {
    mockExchangeCodeForSession.mockResolvedValue({ error: null });

    const response = await callGET(
      "http://localhost:3000/callback?code=valid-code"
    );

    expect(response.status).toBe(307);
    expect(new URL(response.headers.get("location")!).pathname).toBe(
      "/products"
    );
  });

  it("should redirect to custom path when redirect param is valid", async () => {
    mockExchangeCodeForSession.mockResolvedValue({ error: null });

    const response = await callGET(
      "http://localhost:3000/callback?code=valid-code&redirect=/account/orders"
    );

    expect(response.status).toBe(307);
    expect(new URL(response.headers.get("location")!).pathname).toBe(
      "/account/orders"
    );
  });

  it("should ignore protocol-relative redirect (open redirect prevention)", async () => {
    mockExchangeCodeForSession.mockResolvedValue({ error: null });

    const response = await callGET(
      "http://localhost:3000/callback?code=valid-code&redirect=//evil.com"
    );

    expect(response.status).toBe(307);
    expect(new URL(response.headers.get("location")!).pathname).toBe(
      "/products"
    );
  });

  it("should ignore absolute URL redirect (open redirect prevention)", async () => {
    mockExchangeCodeForSession.mockResolvedValue({ error: null });

    const response = await callGET(
      "http://localhost:3000/callback?code=valid-code&redirect=https://evil.com"
    );

    expect(response.status).toBe(307);
    expect(new URL(response.headers.get("location")!).pathname).toBe(
      "/products"
    );
  });

  it("should redirect to /login with error when no code provided", async () => {
    const response = await callGET("http://localhost:3000/callback");

    expect(response.status).toBe(307);
    const location = new URL(response.headers.get("location")!);
    expect(location.pathname).toBe("/login");
    expect(location.searchParams.get("error")).toBe("auth_failed");
  });

  it("should redirect to /login with error when code exchange fails", async () => {
    mockExchangeCodeForSession.mockResolvedValue({
      error: new Error("invalid code"),
    });

    const response = await callGET(
      "http://localhost:3000/callback?code=invalid-code"
    );

    expect(response.status).toBe(307);
    const location = new URL(response.headers.get("location")!);
    expect(location.pathname).toBe("/login");
    expect(location.searchParams.get("error")).toBe("auth_failed");
  });
});
