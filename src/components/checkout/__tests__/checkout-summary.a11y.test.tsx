import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import { CheckoutSummary } from "../checkout-summary";
import { createProduct } from "@/test/factories/product-factory";

expect.extend(toHaveNoViolations);

describe("CheckoutSummary a11y", () => {
  it("should have no accessibility violations", async () => {
    const product = createProduct({
      title: "Test Product",
      images: ["https://placehold.co/800x450"],
    });
    const { container } = render(<CheckoutSummary product={product} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
