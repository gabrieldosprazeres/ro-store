import { render, screen } from "@testing-library/react";
import { ProductCard } from "../product-card";
import { createProduct } from "@/test/factories/product-factory";

describe("ProductCard", () => {
  it("should render product title", () => {
    const product = createProduct({ title: "Custom Warper NPC" });
    render(<ProductCard product={product} />);
    expect(screen.getByText("Custom Warper NPC")).toBeInTheDocument();
  });

  it("should render product price formatted", () => {
    const product = createProduct({ price: 4990 });
    render(<ProductCard product={product} />);
    expect(screen.getByText("R$ 49,90")).toBeInTheDocument();
  });

  it("should render emulator badge", () => {
    const product = createProduct({ emulator: "rathena" });
    render(<ProductCard product={product} />);
    expect(screen.getByText("rAthena")).toBeInTheDocument();
  });

  it("should render category badge", () => {
    const product = createProduct({ category: "plugin_cpp" });
    render(<ProductCard product={product} />);
    expect(screen.getByText("Plugin C++")).toBeInTheDocument();
  });

  it("should link to product detail page", () => {
    const product = createProduct({ slug: "my-product" });
    render(<ProductCard product={product} />);
    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/products/my-product");
  });

  it("should render product image with alt text", () => {
    const product = createProduct({
      title: "Test Product",
      images: ["https://placehold.co/800x450?text=Test"],
    });
    render(<ProductCard product={product} />);
    expect(screen.getByAltText("Test Product")).toBeInTheDocument();
  });

  it("should show fallback when no images", () => {
    const product = createProduct({ images: [] });
    render(<ProductCard product={product} />);
    expect(screen.getByText("Sem imagem")).toBeInTheDocument();
  });
});
