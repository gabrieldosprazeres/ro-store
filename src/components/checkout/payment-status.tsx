"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Loader2, CheckCircle } from "lucide-react";
import { usePaymentStatus } from "@/hooks/use-payment-status";

interface PaymentStatusProps {
  orderId: string;
}

export function PaymentStatus({ orderId }: PaymentStatusProps) {
  const router = useRouter();
  const { data } = usePaymentStatus(orderId);

  useEffect(() => {
    if (data?.status === "paid") {
      const timer = setTimeout(() => {
        router.push(`/checkout/success?order_id=${orderId}`);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [data?.status, orderId, router]);

  if (data?.status === "paid") {
    return (
      <div className="flex items-center justify-center gap-2 text-green-500">
        <CheckCircle className="h-5 w-5" />
        <span className="font-medium">Pagamento confirmado!</span>
      </div>
    );
  }

  if (data?.status === "cancelled") {
    return (
      <div className="text-center text-destructive">
        <p>Pagamento cancelado.</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center gap-2 text-muted-foreground">
      <Loader2 className="h-5 w-5 animate-spin" />
      <span>Aguardando pagamento...</span>
    </div>
  );
}
