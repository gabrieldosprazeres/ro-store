import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import { PriceTag } from "../price-tag";

expect.extend(toHaveNoViolations);

describe("PriceTag a11y", () => {
  it("should have no accessibility violations", async () => {
    const { container } = render(<PriceTag cents={4990} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
