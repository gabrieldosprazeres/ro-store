import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import { OrderRow } from "../order-row";
import { createOrderWithProduct } from "@/test/factories/order-factory";

expect.extend(toHaveNoViolations);

describe("OrderRow a11y", () => {
  it("should have no accessibility violations", async () => {
    const order = createOrderWithProduct({ status: "paid" });
    const { container } = render(<OrderRow order={order} />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
