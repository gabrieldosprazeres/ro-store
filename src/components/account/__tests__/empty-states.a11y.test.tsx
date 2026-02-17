import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import { OrdersEmptyState } from "../orders-empty-state";
import { DownloadsEmptyState } from "../downloads-empty-state";

expect.extend(toHaveNoViolations);

describe("Empty States a11y", () => {
  it("OrdersEmptyState should have no accessibility violations", async () => {
    const { container } = render(<OrdersEmptyState />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it("DownloadsEmptyState should have no accessibility violations", async () => {
    const { container } = render(<DownloadsEmptyState />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
