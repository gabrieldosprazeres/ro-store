import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { OrderRow } from "../order-row";
import { createOrderWithProduct } from "@/test/factories/order-factory";
import { formatDate, formatCurrency } from "@/lib/utils";

describe("OrderRow", () => {
  it("should render product title as a link", () => {
    const order = createOrderWithProduct();
    render(<OrderRow order={order} />);
    const link = screen.getByText(order.product_title).closest("a");
    expect(link).toHaveAttribute(
      "href",
      `/products/${order.products.slug}`
    );
  });

  it("should render formatted date", () => {
    const order = createOrderWithProduct();
    render(<OrderRow order={order} />);
    expect(screen.getByText(formatDate(order.created_at))).toBeInTheDocument();
  });

  it("should render formatted price", () => {
    const order = createOrderWithProduct({ amount: 2990 });
    render(<OrderRow order={order} />);
    expect(
      screen.getByText((content) => content.includes("29,90"))
    ).toBeInTheDocument();
  });

  it("should render status badge", () => {
    const order = createOrderWithProduct({ status: "paid" });
    render(<OrderRow order={order} />);
    expect(screen.getByText("Pago")).toBeInTheDocument();
  });

  it("should use mobile-first layout (flex-col by default)", () => {
    const order = createOrderWithProduct();
    const { container } = render(<OrderRow order={order} />);
    const card = container.querySelector("[data-slot='card']");
    expect(card).toHaveClass("flex-col");
    expect(card).toHaveClass("sm:flex-row");
  });
});
