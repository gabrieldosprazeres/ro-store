import { PriceTag } from "@/components/shared/price-tag";
import {
  EmulatorBadge,
  CategoryBadge,
} from "@/components/shared/compatibility-badge";
import type { Product } from "@/types";

interface ProductInfoProps {
  product: Product;
}

export function ProductInfo({ product }: ProductInfoProps) {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold md:text-3xl">{product.title}</h1>
      <PriceTag cents={product.price} size="lg" />
      <div className="flex flex-wrap gap-2">
        <EmulatorBadge emulator={product.emulator} />
        <CategoryBadge category={product.category} />
      </div>
    </div>
  );
}
