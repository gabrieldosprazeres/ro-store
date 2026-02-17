import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { OrdersEmptyState } from "../orders-empty-state";
import { DownloadsEmptyState } from "../downloads-empty-state";

describe("OrdersEmptyState", () => {
  it("should render empty message", () => {
    render(<OrdersEmptyState />);
    expect(
      screen.getByText("Você ainda não fez nenhuma compra.")
    ).toBeInTheDocument();
  });

  it("should render CTA link to products", () => {
    render(<OrdersEmptyState />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/products");
  });

  it("should render ShoppingBag icon area", () => {
    render(<OrdersEmptyState />);
    expect(
      screen.getByText("Nenhum pedido encontrado")
    ).toBeInTheDocument();
  });
});

describe("DownloadsEmptyState", () => {
  it("should render empty message", () => {
    render(<DownloadsEmptyState />);
    expect(
      screen.getByText("Você ainda não fez nenhuma compra.")
    ).toBeInTheDocument();
  });

  it("should render CTA link to products", () => {
    render(<DownloadsEmptyState />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/products");
  });

  it("should render download icon area", () => {
    render(<DownloadsEmptyState />);
    expect(
      screen.getByText("Nenhum download disponível")
    ).toBeInTheDocument();
  });
});
