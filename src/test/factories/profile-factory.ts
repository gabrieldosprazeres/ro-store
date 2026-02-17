import { faker } from "@faker-js/faker";
import type { Profile } from "@/types";

export function createProfile(overrides: Partial<Profile> = {}): Profile {
  return {
    id: faker.string.uuid(),
    email: faker.internet.email(),
    full_name: faker.person.fullName(),
    cpf: null,
    discord_id: faker.string.numeric(18),
    discord_username: faker.internet.username(),
    avatar_url: faker.image.avatar(),
    role: "customer",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    ...overrides,
  };
}

export function createAdminProfile(
  overrides: Partial<Profile> = {}
): Profile {
  return createProfile({ role: "admin", ...overrides });
}
