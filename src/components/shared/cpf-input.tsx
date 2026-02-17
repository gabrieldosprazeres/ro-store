"use client";

import { forwardRef } from "react";
import { Input } from "@/components/ui/input";

function formatCpf(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9)
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

interface CpfInputProps
  extends Omit<React.ComponentProps<typeof Input>, "onChange"> {
  onChange?: (value: string) => void;
}

export const CpfInput = forwardRef<HTMLInputElement, CpfInputProps>(
  ({ onChange, value, ...props }, ref) => {
    return (
      <Input
        ref={ref}
        type="text"
        inputMode="numeric"
        placeholder="000.000.000-00"
        maxLength={14}
        value={typeof value === "string" ? formatCpf(value) : value}
        onChange={(e) => {
          const formatted = formatCpf(e.target.value);
          e.target.value = formatted;
          onChange?.(formatted);
        }}
        {...props}
      />
    );
  }
);

CpfInput.displayName = "CpfInput";
