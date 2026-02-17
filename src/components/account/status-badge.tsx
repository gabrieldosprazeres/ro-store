import type { OrderStatus } from "@/types";
import { Badge } from "@/components/ui/badge";

const statusConfig: Record<
  OrderStatus,
  { label: string; variant: "default" | "secondary" | "destructive" | "outline"; className: string }
> = {
  paid: {
    label: "Pago",
    variant: "default",
    className: "bg-green-600 text-white hover:bg-green-600",
  },
  pending: {
    label: "Pendente",
    variant: "secondary",
    className: "bg-yellow-500/15 text-yellow-600 border-yellow-500/20",
  },
  cancelled: {
    label: "Cancelado",
    variant: "destructive",
    className: "",
  },
  refunded: {
    label: "Reembolsado",
    variant: "outline",
    className: "",
  },
};

interface StatusBadgeProps {
  status: OrderStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <Badge variant={config.variant} className={config.className}>
      {config.label}
    </Badge>
  );
}
