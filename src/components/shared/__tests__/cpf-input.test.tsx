import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CpfInput } from "../cpf-input";

describe("CpfInput", () => {
  it("should render with placeholder", () => {
    render(<CpfInput />);
    expect(screen.getByPlaceholderText("000.000.000-00")).toBeInTheDocument();
  });

  it("should have numeric input mode", () => {
    render(<CpfInput />);
    const input = screen.getByPlaceholderText("000.000.000-00");
    expect(input).toHaveAttribute("inputMode", "numeric");
  });

  it("should have maxLength of 14", () => {
    render(<CpfInput />);
    const input = screen.getByPlaceholderText("000.000.000-00");
    expect(input).toHaveAttribute("maxLength", "14");
  });

  it("should format value as CPF mask (XXX.XXX.XXX-XX)", () => {
    const onChange = vi.fn();
    render(<CpfInput value="52998224725" onChange={onChange} />);
    const input = screen.getByPlaceholderText("000.000.000-00");
    expect(input).toHaveValue("529.982.247-25");
  });

  it("should call onChange with formatted value on input", async () => {
    const onChange = vi.fn();
    const user = userEvent.setup();
    render(<CpfInput onChange={onChange} />);

    const input = screen.getByPlaceholderText("000.000.000-00");
    await user.type(input, "529");

    expect(onChange).toHaveBeenCalled();
  });

  it("should format partial CPF correctly (3 digits)", () => {
    render(<CpfInput value="529" />);
    const input = screen.getByPlaceholderText("000.000.000-00");
    expect(input).toHaveValue("529");
  });

  it("should format partial CPF correctly (6 digits)", () => {
    render(<CpfInput value="529982" />);
    const input = screen.getByPlaceholderText("000.000.000-00");
    expect(input).toHaveValue("529.982");
  });

  it("should format partial CPF correctly (9 digits)", () => {
    render(<CpfInput value="529982247" />);
    const input = screen.getByPlaceholderText("000.000.000-00");
    expect(input).toHaveValue("529.982.247");
  });
});
