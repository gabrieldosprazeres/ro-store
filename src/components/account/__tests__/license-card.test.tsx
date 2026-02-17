import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { LicenseCard } from "../license-card";
import { createOrderWithDetails } from "@/test/factories/order-factory";
import { createLicense } from "@/test/factories/license-factory";

vi.mock("@/lib/actions/download", () => ({
  generateDownloadUrl: vi.fn(),
}));

vi.mock("@/lib/actions/license", () => ({
  updateBoundIp: vi.fn(),
}));

vi.mock("sonner", () => ({
  toast: { success: vi.fn(), error: vi.fn() },
}));

describe("LicenseCard", () => {
  it("should render product title as link", () => {
    const order = createOrderWithDetails();
    render(<LicenseCard order={order} />);

    const link = screen.getByText(order.product_title).closest("a");
    expect(link).toHaveAttribute(
      "href",
      `/products/${order.products.slug}`
    );
  });

  it("should render license key when license exists", () => {
    const license = createLicense({ license_key: "abc123def456" });
    const order = createOrderWithDetails({ licenses: license });
    render(<LicenseCard order={order} />);

    expect(screen.getByText("abc123def456")).toBeInTheDocument();
  });

  it("should render copy button when license exists", () => {
    const license = createLicense();
    const order = createOrderWithDetails({ licenses: license });
    render(<LicenseCard order={order} />);

    expect(screen.getByRole("button", { name: /copiar/i })).toBeInTheDocument();
  });

  it("should render download button with correct count", () => {
    const order = createOrderWithDetails({
      downloads: [{ count: 3 }],
    });
    render(<LicenseCard order={order} />);

    expect(screen.getByText("2 downloads restantes")).toBeInTheDocument();
  });

  it("should render IP binding form when license exists", () => {
    const license = createLicense();
    const order = createOrderWithDetails({ licenses: license });
    render(<LicenseCard order={order} />);

    expect(screen.getByText("IP vinculado:")).toBeInTheDocument();
  });

  it("should not render license section when no license", () => {
    const order = createOrderWithDetails({ licenses: null });
    render(<LicenseCard order={order} />);

    expect(screen.queryByText("IP vinculado:")).not.toBeInTheDocument();
  });

  it("should handle zero downloads", () => {
    const order = createOrderWithDetails({ downloads: [{ count: 0 }] });
    render(<LicenseCard order={order} />);

    expect(screen.getByText("5 downloads restantes")).toBeInTheDocument();
  });

  it("should handle missing downloads array gracefully", () => {
    const order = createOrderWithDetails();
    // @ts-expect-error -- testing edge case
    order.downloads = [];
    render(<LicenseCard order={order} />);

    expect(screen.getByText("5 downloads restantes")).toBeInTheDocument();
  });
});
