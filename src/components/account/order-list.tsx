import type { OrderWithProduct } from "@/types";
import { OrderRow } from "@/components/account/order-row";

interface OrderListProps {
  orders: OrderWithProduct[];
}

export function OrderList({ orders }: OrderListProps) {
  return (
    <div className="space-y-3">
      {orders.map((order) => (
        <OrderRow key={order.id} order={order} />
      ))}
    </div>
  );
}
