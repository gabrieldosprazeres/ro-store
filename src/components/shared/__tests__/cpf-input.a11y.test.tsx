import { render } from "@testing-library/react";
import { axe, toHaveNoViolations } from "jest-axe";
import { CpfInput } from "../cpf-input";

expect.extend(toHaveNoViolations);

describe("CpfInput a11y", () => {
  it("should have no accessibility violations", async () => {
    const { container } = render(
      <label>
        CPF
        <CpfInput value="" onChange={() => {}} />
      </label>
    );
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
