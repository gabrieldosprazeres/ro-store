import { describe, it, expect } from "vitest";
import { ipv4Schema, bindIpSchema } from "../account";
import { faker } from "@faker-js/faker";

describe("ipv4Schema", () => {
  it("should accept valid IPv4 addresses", () => {
    const validIps = ["192.168.1.1", "10.0.0.1", "255.255.255.255", "0.0.0.0"];
    for (const ip of validIps) {
      const result = ipv4Schema.safeParse(ip);
      expect(result.success).toBe(true);
    }
  });

  it("should reject IPv4 with octets above 255", () => {
    const result = ipv4Schema.safeParse("256.1.1.1");
    expect(result.success).toBe(false);
  });

  it("should reject incomplete IPv4", () => {
    const result = ipv4Schema.safeParse("192.168.1");
    expect(result.success).toBe(false);
  });

  it("should reject IPv4 with letters", () => {
    const result = ipv4Schema.safeParse("192.168.1.abc");
    expect(result.success).toBe(false);
  });

  it("should reject empty string", () => {
    const result = ipv4Schema.safeParse("");
    expect(result.success).toBe(false);
  });

  it("should reject IPv6 addresses", () => {
    const result = ipv4Schema.safeParse("::1");
    expect(result.success).toBe(false);
  });

  it("should reject IPv4 with extra octets", () => {
    const result = ipv4Schema.safeParse("192.168.1.1.1");
    expect(result.success).toBe(false);
  });

  it("should reject IPv4 with leading/trailing spaces", () => {
    const result = ipv4Schema.safeParse(" 192.168.1.1 ");
    expect(result.success).toBe(false);
  });
});

describe("bindIpSchema", () => {
  it("should accept valid licenseId and ip", () => {
    const data = { licenseId: faker.string.uuid(), ip: "192.168.1.100" };
    const result = bindIpSchema.safeParse(data);
    expect(result.success).toBe(true);
  });

  it("should reject invalid licenseId (not uuid)", () => {
    const data = { licenseId: "not-a-uuid", ip: "192.168.1.100" };
    const result = bindIpSchema.safeParse(data);
    expect(result.success).toBe(false);
  });

  it("should reject invalid ip", () => {
    const data = { licenseId: faker.string.uuid(), ip: "999.999.999.999" };
    const result = bindIpSchema.safeParse(data);
    expect(result.success).toBe(false);
  });

  it("should reject missing licenseId", () => {
    const data = { ip: "192.168.1.100" };
    const result = bindIpSchema.safeParse(data);
    expect(result.success).toBe(false);
  });

  it("should reject missing ip", () => {
    const data = { licenseId: faker.string.uuid() };
    const result = bindIpSchema.safeParse(data);
    expect(result.success).toBe(false);
  });

  it("should return typed data on success", () => {
    const data = { licenseId: faker.string.uuid(), ip: "10.0.0.1" };
    const result = bindIpSchema.safeParse(data);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.licenseId).toBe(data.licenseId);
      expect(result.data.ip).toBe(data.ip);
    }
  });
});
