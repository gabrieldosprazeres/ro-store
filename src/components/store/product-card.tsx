import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { PriceTag } from "@/components/shared/price-tag";
import {
  EmulatorBadge,
  CategoryBadge,
} from "@/components/shared/compatibility-badge";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product.slug}`}>
      <Card className="group overflow-hidden transition-all hover:border-primary hover:shadow-[0_0_20px_rgba(25,184,255,0.15)]">
        <div className="relative aspect-video w-full overflow-hidden bg-muted">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.title}
              fill
              className="object-cover transition-transform group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              Sem imagem
            </div>
          )}
        </div>
        <div className="flex flex-col gap-2 p-4">
          <h3 className="line-clamp-1 font-semibold">{product.title}</h3>
          <div className="flex flex-wrap gap-1.5">
            <EmulatorBadge emulator={product.emulator} />
            <CategoryBadge category={product.category} />
          </div>
          <PriceTag cents={product.price} size="md" />
        </div>
      </Card>
    </Link>
  );
}
