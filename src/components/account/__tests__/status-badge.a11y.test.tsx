import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import { StatusBadge } from "../status-badge";
import type { OrderStatus } from "@/types";

expect.extend(toHaveNoViolations);

describe("StatusBadge a11y", () => {
  const statuses: OrderStatus[] = ["paid", "pending", "cancelled", "refunded"];

  statuses.forEach((status) => {
    it(`should have no accessibility violations for status "${status}"`, async () => {
      const { container } = render(<StatusBadge status={status} />);
      const results = await axe(container);
      expect(results).toHaveNoViolations();
    });
  });
});
