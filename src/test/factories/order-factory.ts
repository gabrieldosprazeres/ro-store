import { faker } from "@faker-js/faker";
import type {
  Order,
  OrderWithProduct,
  OrderWithDetails,
  OrderStatus,
} from "@/types";
import { createProduct } from "./product-factory";

const statuses: OrderStatus[] = ["pending", "paid", "cancelled", "refunded"];

export function createOrder(overrides: Partial<Order> = {}): Order {
  return {
    id: faker.string.uuid(),
    user_id: faker.string.uuid(),
    product_id: faker.string.uuid(),
    product_title: faker.commerce.productName(),
    amount: faker.number.int({ min: 990, max: 9990 }),
    status: faker.helpers.arrayElement(statuses),
    payment_id: faker.string.alphanumeric(20),
    payment_method: "pix",
    terms_accepted_at: new Date().toISOString(),
    terms_ip: faker.internet.ipv4(),
    paid_at: null,
    cancelled_at: null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    ...overrides,
  };
}

export function createOrderWithProduct(
  overrides: Partial<OrderWithProduct> = {}
): OrderWithProduct {
  const product = createProduct();
  return {
    ...createOrder({ product_id: product.id, product_title: product.title }),
    products: product,
    ...overrides,
  } as OrderWithProduct;
}

export function createOrderWithDetails(
  overrides: Partial<OrderWithDetails> = {}
): OrderWithDetails {
  const product = createProduct();
  return {
    ...createOrder({
      product_id: product.id,
      product_title: product.title,
      status: "paid",
    }),
    products: product,
    licenses: null,
    downloads: [{ count: 0 }],
    ...overrides,
  } as OrderWithDetails;
}
