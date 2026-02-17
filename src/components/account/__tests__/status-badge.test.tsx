import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { StatusBadge } from "../status-badge";
import type { OrderStatus } from "@/types";

describe("StatusBadge", () => {
  const statusLabels: Record<OrderStatus, string> = {
    paid: "Pago",
    pending: "Pendente",
    cancelled: "Cancelado",
    refunded: "Reembolsado",
  };

  it.each(Object.entries(statusLabels))(
    'should render "%s" status as "%s"',
    (status, label) => {
      render(<StatusBadge status={status as OrderStatus} />);
      expect(screen.getByText(label)).toBeInTheDocument();
    }
  );

  it("should render paid status with green styling", () => {
    const { container } = render(<StatusBadge status="paid" />);
    const badge = container.querySelector("[data-slot='badge']");
    expect(badge).toHaveClass("bg-green-600");
  });

  it("should render cancelled status with destructive variant", () => {
    const { container } = render(<StatusBadge status="cancelled" />);
    const badge = container.querySelector("[data-slot='badge']");
    expect(badge?.getAttribute("data-variant")).toBe("destructive");
  });

  it("should render refunded status with outline variant", () => {
    const { container } = render(<StatusBadge status="refunded" />);
    const badge = container.querySelector("[data-slot='badge']");
    expect(badge?.getAttribute("data-variant")).toBe("outline");
  });
});
