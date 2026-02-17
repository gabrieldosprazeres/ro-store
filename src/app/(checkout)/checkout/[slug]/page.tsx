import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { CheckoutSummary } from "@/components/checkout/checkout-summary";
import { CheckoutForm } from "@/components/checkout/checkout-form";

interface CheckoutPageProps {
  params: Promise<{ slug: string }>;
}

export const metadata: Metadata = {
  title: "Checkout",
};

export default async function CheckoutPage({ params }: CheckoutPageProps) {
  const { slug } = await params;
  const supabase = await createClient();

  const { data: product } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();

  if (!product) {
    notFound();
  }

  // Get user profile for pre-filling
  const {
    data: { user },
  } = await supabase.auth.getUser();

  let defaultCpf: string | undefined;
  let defaultName: string | undefined;

  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("cpf, full_name")
      .eq("id", user.id)
      .single();

    defaultCpf = profile?.cpf ?? undefined;
    defaultName = profile?.full_name ?? undefined;
  }

  return (
    <div className="space-y-6">
      <CheckoutSummary product={product} />
      <CheckoutForm
        productSlug={product.slug}
        price={product.price}
        defaultCpf={defaultCpf}
        defaultName={defaultName}
      />
    </div>
  );
}
