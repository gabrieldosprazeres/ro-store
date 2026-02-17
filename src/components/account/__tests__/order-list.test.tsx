import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { OrderList } from "../order-list";
import { createOrderWithProduct } from "@/test/factories/order-factory";

describe("OrderList", () => {
  it("should render all orders", () => {
    const orders = [
      createOrderWithProduct({ product_title: "NPC Custom Shop" }),
      createOrderWithProduct({ product_title: "Plugin WoE Timer" }),
      createOrderWithProduct({ product_title: "Visual Aura Effect" }),
    ];

    render(<OrderList orders={orders} />);

    expect(screen.getByText("NPC Custom Shop")).toBeInTheDocument();
    expect(screen.getByText("Plugin WoE Timer")).toBeInTheDocument();
    expect(screen.getByText("Visual Aura Effect")).toBeInTheDocument();
  });

  it("should render nothing when orders array is empty", () => {
    const { container } = render(<OrderList orders={[]} />);
    const items = container.querySelectorAll("[data-slot='card']");
    expect(items).toHaveLength(0);
  });
});
