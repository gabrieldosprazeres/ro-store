import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { OrderWithProduct } from "@/types";
import { AccountTabs } from "@/components/account/account-tabs";
import { OrderList } from "@/components/account/order-list";
import { OrdersEmptyState } from "@/components/account/orders-empty-state";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Meus Pedidos",
};

export default async function OrdersPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: orders } = await supabase
    .from("orders")
    .select("*, products(*)")
    .order("created_at", { ascending: false });

  const typedOrders = (orders ?? []) as OrderWithProduct[];

  return (
    <div>
      <h1 className="text-2xl font-bold">Minha Conta</h1>
      <div className="mt-4">
        <AccountTabs />
      </div>
      {typedOrders.length > 0 ? (
        <OrderList orders={typedOrders} />
      ) : (
        <OrdersEmptyState />
      )}
    </div>
  );
}
