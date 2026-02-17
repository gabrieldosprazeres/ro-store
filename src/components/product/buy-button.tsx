"use client";

import { ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { formatCurrency } from "@/lib/utils";

interface BuyButtonProps {
  slug: string;
  price: number;
}

export function BuyButton({ slug, price }: BuyButtonProps) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  function handleClick() {
    if (!user) {
      router.push(`/login?redirect=/checkout/${slug}`);
    } else {
      router.push(`/checkout/${slug}`);
    }
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t bg-background p-4 lg:static lg:border-0 lg:bg-transparent lg:p-0">
      <Button
        size="lg"
        className="w-full gap-2 text-base"
        onClick={handleClick}
        disabled={isLoading}
      >
        <ShoppingBag className="h-5 w-5" />
        Comprar — {formatCurrency(price)}
      </Button>
    </div>
  );
}
