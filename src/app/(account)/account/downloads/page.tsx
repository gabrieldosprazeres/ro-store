import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { OrderWithDetails } from "@/types";
import { AccountTabs } from "@/components/account/account-tabs";
import { LicenseCard } from "@/components/account/license-card";
import { DownloadsEmptyState } from "@/components/account/downloads-empty-state";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Meus Downloads",
};

export default async function DownloadsPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: orders } = await supabase
    .from("orders")
    .select("*, products(*), licenses(*), downloads(count)")
    .eq("status", "paid")
    .order("created_at", { ascending: false });

  const typedOrders = (orders ?? []) as OrderWithDetails[];

  return (
    <div>
      <h1 className="text-2xl font-bold">Minha Conta</h1>
      <div className="mt-4">
        <AccountTabs />
      </div>
      {typedOrders.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2">
          {typedOrders.map((order) => (
            <LicenseCard key={order.id} order={order} />
          ))}
        </div>
      ) : (
        <DownloadsEmptyState />
      )}
    </div>
  );
}
