import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle, Download, ShoppingBag } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { CopyButton } from "@/components/shared/copy-button";
import { formatCurrency } from "@/lib/utils";

interface SuccessPageProps {
  searchParams: Promise<{ order_id?: string }>;
}

export const metadata: Metadata = {
  title: "Pagamento Confirmado",
};

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const { order_id } = await searchParams;
  if (!order_id) notFound();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) notFound();

  const { data: order } = await supabase
    .from("orders")
    .select("*, licenses(license_key)")
    .eq("id", order_id)
    .eq("user_id", user.id)
    .single();

  if (!order || order.status !== "paid") notFound();

  const licenseKey = order.licenses?.[0]?.license_key ?? null;

  return (
    <div className="space-y-6 text-center">
      <CheckCircle className="mx-auto h-16 w-16 text-green-500" />

      <div>
        <h1 className="text-2xl font-bold">Pagamento Confirmado!</h1>
        <p className="mt-1 text-muted-foreground">{order.product_title}</p>
        <p className="mt-1 text-lg font-semibold">
          {formatCurrency(order.amount)}
        </p>
      </div>

      {licenseKey && (
        <div className="space-y-2">
          <p className="text-sm font-medium">Sua chave de licença:</p>
          <div className="flex items-center justify-center gap-2 rounded-lg border bg-muted/50 p-4">
            <code className="font-mono text-sm">{licenseKey}</code>
            <CopyButton text={licenseKey} />
          </div>
        </div>
      )}

      <div className="space-y-3 pt-2">
        <Button asChild size="lg" className="w-full gap-2">
          <Link href="/account/downloads">
            <Download className="h-5 w-5" />
            Fazer Download
          </Link>
        </Button>

        <Button asChild variant="outline" size="lg" className="w-full gap-2">
          <Link href="/products">
            <ShoppingBag className="h-5 w-5" />
            Voltar para a Loja
          </Link>
        </Button>
      </div>

      <p className="text-xs text-muted-foreground">
        Enviamos os detalhes da compra para seu email.
      </p>
    </div>
  );
}
