import { faker } from "@faker-js/faker";
import type { License } from "@/types";

export function createLicense(overrides: Partial<License> = {}): License {
  return {
    id: faker.string.uuid(),
    order_id: faker.string.uuid(),
    license_key: faker.string.hexadecimal({ length: 32, prefix: "" }),
    bound_ip: null,
    ip_changed_at: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    ...overrides,
  };
}
