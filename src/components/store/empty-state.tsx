import { Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface EmptyStateProps {
  hasFilters?: boolean;
}

export function EmptyState({ hasFilters }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
      <Package className="h-16 w-16 text-muted-foreground" />
      <div>
        <h2 className="text-xl font-semibold">Nenhum produto encontrado</h2>
        <p className="mt-1 text-muted-foreground">
          {hasFilters
            ? "Tente remover os filtros aplicados."
            : "Ainda não há produtos disponíveis."}
        </p>
      </div>
      {hasFilters && (
        <Button variant="outline" asChild>
          <Link href="/products">Limpar filtros</Link>
        </Button>
      )}
    </div>
  );
}
