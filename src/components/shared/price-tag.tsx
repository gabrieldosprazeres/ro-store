import { formatCurrency } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface PriceTagProps {
  cents: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function PriceTag({ cents, size = "md", className }: PriceTagProps) {
  return (
    <span
      className={cn(
        "font-bold text-foreground",
        size === "sm" && "text-sm",
        size === "md" && "text-base",
        size === "lg" && "text-2xl",
        className
      )}
    >
      {formatCurrency(cents)}
    </span>
  );
}
