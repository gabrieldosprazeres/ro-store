import { render, screen } from "@testing-library/react";
import { PriceTag } from "../price-tag";

describe("PriceTag", () => {
  it("should format cents to BRL currency", () => {
    render(<PriceTag cents={4990} />);
    expect(screen.getByText("R$ 49,90")).toBeInTheDocument();
  });

  it("should format zero cents", () => {
    render(<PriceTag cents={0} />);
    expect(screen.getByText("R$ 0,00")).toBeInTheDocument();
  });

  it("should format large values", () => {
    render(<PriceTag cents={99990} />);
    expect(screen.getByText("R$ 999,90")).toBeInTheDocument();
  });

  it("should apply sm size class", () => {
    const { container } = render(<PriceTag cents={1000} size="sm" />);
    expect(container.firstChild).toHaveClass("text-sm");
  });

  it("should apply lg size class", () => {
    const { container } = render(<PriceTag cents={1000} size="lg" />);
    expect(container.firstChild).toHaveClass("text-2xl");
  });

  it("should apply md size class by default", () => {
    const { container } = render(<PriceTag cents={1000} />);
    expect(container.firstChild).toHaveClass("text-base");
  });

  it("should accept custom className", () => {
    const { container } = render(
      <PriceTag cents={1000} className="text-primary" />
    );
    expect(container.firstChild).toHaveClass("text-primary");
  });
});
