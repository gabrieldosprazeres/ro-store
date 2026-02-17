import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function DownloadsEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 text-center">
      <Download className="h-16 w-16 text-muted-foreground" />
      <div>
        <h2 className="text-xl font-semibold">Nenhum download disponível</h2>
        <p className="mt-1 text-muted-foreground">
          Você ainda não fez nenhuma compra.
        </p>
      </div>
      <Button asChild>
        <Link href="/products">Explorar produtos &rarr;</Link>
      </Button>
    </div>
  );
}
