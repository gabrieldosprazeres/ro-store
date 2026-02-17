import Image from "next/image";
import { PriceTag } from "@/components/shared/price-tag";
import {
  EmulatorBadge,
  CategoryBadge,
} from "@/components/shared/compatibility-badge";
import type { Product } from "@/types";

interface CheckoutSummaryProps {
  product: Product;
}

export function CheckoutSummary({ product }: CheckoutSummaryProps) {
  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">Resumo do Pedido</h2>
      <div className="flex items-center gap-4 rounded-lg border bg-card p-4">
        <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-md bg-muted">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.title}
              fill
              className="object-cover"
              sizes="96px"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-xs text-muted-foreground">
              Sem imagem
            </div>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate font-medium">{product.title}</h3>
          <div className="mt-1 flex gap-2">
            <EmulatorBadge emulator={product.emulator} />
            <CategoryBadge category={product.category} />
          </div>
          <PriceTag cents={product.price} size="lg" className="mt-2" />
        </div>
      </div>
    </div>
  );
}
