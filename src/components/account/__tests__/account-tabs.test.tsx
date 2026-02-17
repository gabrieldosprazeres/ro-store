import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { AccountTabs } from "../account-tabs";

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(() => "/account/orders"),
}));

describe("AccountTabs", () => {
  it("should render both tabs", () => {
    render(<AccountTabs />);
    expect(screen.getByText("Meus Pedidos")).toBeInTheDocument();
    expect(screen.getByText("Meus Downloads")).toBeInTheDocument();
  });

  it("should render links with correct hrefs", () => {
    render(<AccountTabs />);
    const ordersLink = screen.getByText("Meus Pedidos").closest("a");
    const downloadsLink = screen.getByText("Meus Downloads").closest("a");
    expect(ordersLink).toHaveAttribute("href", "/account/orders");
    expect(downloadsLink).toHaveAttribute("href", "/account/downloads");
  });

  it("should highlight active tab based on pathname", () => {
    render(<AccountTabs />);
    const ordersLink = screen.getByText("Meus Pedidos").closest("a");
    expect(ordersLink).toHaveClass("bg-background");
  });

  it("should not highlight inactive tab", () => {
    render(<AccountTabs />);
    const downloadsLink = screen.getByText("Meus Downloads").closest("a");
    expect(downloadsLink).not.toHaveClass("bg-background");
  });
});
