import { render, screen } from "@testing-library/react";
import { ProductInfo } from "../product-info";
import { createProduct } from "@/test/factories/product-factory";

describe("ProductInfo", () => {
  it("should render product title as heading", () => {
    const product = createProduct({ title: "Custom Warper NPC" });
    render(<ProductInfo product={product} />);
    expect(
      screen.getByRole("heading", { name: "Custom Warper NPC" })
    ).toBeInTheDocument();
  });

  it("should render product price", () => {
    const product = createProduct({ price: 4990 });
    render(<ProductInfo product={product} />);
    expect(screen.getByText("R$ 49,90")).toBeInTheDocument();
  });

  it("should render emulator badge", () => {
    const product = createProduct({ emulator: "hercules" });
    render(<ProductInfo product={product} />);
    expect(screen.getByText("Hercules")).toBeInTheDocument();
  });

  it("should render category badge", () => {
    const product = createProduct({ category: "visual_mod" });
    render(<ProductInfo product={product} />);
    expect(screen.getByText("Visual Mod")).toBeInTheDocument();
  });
});
