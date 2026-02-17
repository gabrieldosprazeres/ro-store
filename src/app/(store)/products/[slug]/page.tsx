import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { ProductGallery } from "@/components/product/product-gallery";
import { ProductInfo } from "@/components/product/product-info";
import { CompatibilityTable } from "@/components/product/compatibility-table";
import { BuyButton } from "@/components/product/buy-button";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

async function getProduct(slug: string) {
  const supabase = await createClient();
  const { data } = await supabase
    .from("products")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .single();
  return data;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    return { title: "Produto não encontrado" };
  }

  const description = product.description?.slice(0, 160) ?? "";

  return {
    title: product.title,
    description,
    openGraph: {
      title: product.title,
      description,
      images: product.images?.[0] ? [{ url: product.images[0] }] : [],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProduct(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="space-y-6 pb-24 lg:pb-0">
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Gallery — 3/5 on desktop */}
        <div className="lg:col-span-3">
          <ProductGallery
            images={product.images}
            videoUrl={product.video_url}
            title={product.title}
          />
        </div>

        {/* Info sidebar — 2/5 on desktop */}
        <div className="space-y-4 lg:col-span-2">
          <ProductInfo product={product} />
          <CompatibilityTable product={product} />
          <div className="hidden lg:block">
            <BuyButton slug={product.slug} price={product.price} />
          </div>
        </div>
      </div>

      {/* Description */}
      {product.description && (
        <div className="prose prose-invert max-w-none">
          <h2 className="text-lg font-semibold">Descrição</h2>
          <div className="mt-2 whitespace-pre-line text-muted-foreground">
            {product.description}
          </div>
        </div>
      )}

      {/* Mobile fixed buy button */}
      <div className="lg:hidden">
        <BuyButton slug={product.slug} price={product.price} />
      </div>
    </div>
  );
}
