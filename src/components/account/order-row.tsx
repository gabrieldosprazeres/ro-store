import Link from "next/link";
import type { OrderWithProduct } from "@/types";
import { Card } from "@/components/ui/card";
import { PriceTag } from "@/components/shared/price-tag";
import { StatusBadge } from "@/components/account/status-badge";
import { formatDate } from "@/lib/utils";

interface OrderRowProps {
  order: OrderWithProduct;
}

export function OrderRow({ order }: OrderRowProps) {
  return (
    <Card className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <h3 className="font-medium">
          <Link
            href={`/products/${order.products.slug}`}
            className="hover:underline"
          >
            {order.product_title}
          </Link>
        </h3>
        <p className="text-sm text-muted-foreground">
          {formatDate(order.created_at)}
        </p>
      </div>
      <div className="flex items-center gap-3">
        <PriceTag cents={order.amount} size="sm" />
        <StatusBadge status={order.status} />
      </div>
    </Card>
  );
}
