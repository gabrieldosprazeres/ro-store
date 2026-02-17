import { createClient } from "@/lib/supabase/server";
import { ProductGrid } from "@/components/store/product-grid";
import { ProductFilters } from "@/components/store/product-filters";
import { EmptyState } from "@/components/store/empty-state";
import type { EmulatorType, ProductCategory } from "@/types";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Produtos",
};

interface ProductsPageProps {
  searchParams: Promise<{
    emulator?: string;
    category?: string;
    q?: string;
  }>;
}

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const params = await searchParams;
  const { emulator, category, q } = params;

  const supabase = await createClient();

  let query = supabase
    .from("products")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (emulator && emulator !== "all") {
    query = query.or(`emulator.eq.${emulator},emulator.eq.both`);
  }

  if (category) {
    query = query.eq("category", category as ProductCategory);
  }

  if (q) {
    query = query.ilike("title", `%${q}%`);
  }

  const { data: products } = await query;

  const hasFilters = !!(emulator || category || q);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Produtos</h1>
        <p className="mt-1 text-muted-foreground">
          Mods para Ragnarok Online
        </p>
      </div>

      <ProductFilters
        currentEmulator={emulator as EmulatorType}
        currentCategory={category as ProductCategory}
        currentSearch={q}
      />

      {products && products.length > 0 ? (
        <>
          <p className="text-sm text-muted-foreground">
            {products.length} {products.length === 1 ? "produto encontrado" : "produtos encontrados"}
          </p>
          <ProductGrid products={products} />
        </>
      ) : (
        <EmptyState hasFilters={hasFilters} />
      )}
    </div>
  );
}
