import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import { ProductCard } from "../product-card";
import { createProduct } from "@/test/factories/product-factory";

expect.extend(toHaveNoViolations);

describe("ProductCard a11y", () => {
  it("should have no accessibility violations with image", async () => {
    const product = createProduct({
      title: "Custom NPC",
      images: ["https://placehold.co/800x450"],
    });
    const { container } = render(<ProductCard product={product} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("should have no accessibility violations without image", async () => {
    const product = createProduct({ images: [] });
    const { container } = render(<ProductCard product={product} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
