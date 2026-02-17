import { faker } from "@faker-js/faker";
import type { Product } from "@/types";

const categories = ["script_npc", "plugin_cpp", "visual_mod"] as const;
const emulators = ["rathena", "hercules", "both"] as const;

export function createProduct(overrides: Partial<Product> = {}): Product {
  const title = overrides.title ?? faker.commerce.productName();
  return {
    id: faker.string.uuid(),
    title,
    slug: faker.helpers.slugify(title).toLowerCase(),
    description: faker.lorem.paragraphs(2),
    price: faker.number.int({ min: 990, max: 9990 }),
    category: faker.helpers.arrayElement(categories),
    emulator: faker.helpers.arrayElement(emulators),
    compatibility: {
      install_type: "Script NPC (.txt)",
      requirements: "rAthena 2024+",
      hexed_date: "2021-11-03",
      client_version: "2021-11-03+",
    },
    images: [`https://placehold.co/800x450?text=${encodeURIComponent(title)}`],
    video_url: null,
    file_path: `products/${faker.helpers.slugify(title).toLowerCase()}.zip`,
    is_active: true,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    ...overrides,
  };
}
