import { render, screen } from "@testing-library/react";
import { ProductGrid } from "../product-grid";
import { createProduct } from "@/test/factories/product-factory";

describe("ProductGrid", () => {
  it("should render all products", () => {
    const products = [
      createProduct({ title: "Product A" }),
      createProduct({ title: "Product B" }),
      createProduct({ title: "Product C" }),
    ];
    render(<ProductGrid products={products} />);
    expect(screen.getByText("Product A")).toBeInTheDocument();
    expect(screen.getByText("Product B")).toBeInTheDocument();
    expect(screen.getByText("Product C")).toBeInTheDocument();
  });

  it("should render nothing for empty products array", () => {
    const { container } = render(<ProductGrid products={[]} />);
    const grid = container.firstChild as HTMLElement;
    expect(grid.children).toHaveLength(0);
  });

  it("should have responsive grid classes", () => {
    const products = [createProduct()];
    const { container } = render(<ProductGrid products={products} />);
    const grid = container.firstChild as HTMLElement;
    expect(grid).toHaveClass("grid-cols-1");
    expect(grid).toHaveClass("sm:grid-cols-2");
    expect(grid).toHaveClass("lg:grid-cols-3");
  });
});
