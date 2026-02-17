import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CopyButton } from "../copy-button";

describe("CopyButton", () => {
  it("should render with copy icon", () => {
    render(<CopyButton text="test-text" />);
    expect(screen.getByRole("button", { name: "Copiar" })).toBeInTheDocument();
  });

  it("should copy text to clipboard on click", async () => {
    const user = userEvent.setup();
    render(<CopyButton text="my-license-key" />);

    await user.click(screen.getByRole("button", { name: "Copiar" }));

    // userEvent.setup() installs its own clipboard stub on navigator.clipboard
    // so we read from it directly instead of mocking writeText
    const clipboardText = await navigator.clipboard.readText();
    expect(clipboardText).toBe("my-license-key");
  });

  it("should show 'Copiado' label after click", async () => {
    const user = userEvent.setup();
    render(<CopyButton text="test" />);

    await user.click(screen.getByRole("button", { name: "Copiar" }));
    expect(
      screen.getByRole("button", { name: "Copiado" })
    ).toBeInTheDocument();
  });
});
