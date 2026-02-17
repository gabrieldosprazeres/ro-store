"use client";

import { Clock } from "lucide-react";
import { CopyButton } from "@/components/shared/copy-button";
import { useCountdown } from "@/hooks/use-countdown";
import { PaymentStatus } from "./payment-status";
import { formatCurrency } from "@/lib/utils";

interface PixPaymentProps {
  orderId: string;
  qrCode: string;
  payload: string;
  expirationDate: string;
  amount: number;
}

export function PixPayment({
  orderId,
  qrCode,
  payload,
  expirationDate,
  amount,
}: PixPaymentProps) {
  const { minutes, seconds, isExpired } = useCountdown(expirationDate);

  if (isExpired) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-destructive">
          O tempo para pagamento expirou. Por favor, tente novamente.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-lg font-semibold">Escaneie o QR Code</h2>
        <p className="text-sm text-muted-foreground">ou copie o código</p>
      </div>

      {/* QR Code */}
      <div className="flex justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`data:image/png;base64,${qrCode}`}
          alt="QR Code Pix"
          width={240}
          height={240}
          className="rounded-lg"
        />
      </div>

      {/* Countdown */}
      <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
        <Clock className="h-4 w-4" />
        <span>
          Expira em {String(minutes).padStart(2, "0")}:
          {String(seconds).padStart(2, "0")}
        </span>
      </div>

      {/* Copia e Cola */}
      <div className="space-y-2">
        <p className="text-sm font-medium">Pix Copia e Cola:</p>
        <div className="flex items-center gap-2 rounded-lg border bg-muted/50 p-3">
          <code className="flex-1 truncate text-xs">{payload}</code>
          <CopyButton text={payload} />
        </div>
      </div>

      {/* Amount */}
      <p className="text-center text-2xl font-bold">
        {formatCurrency(amount)}
      </p>

      {/* Payment Status Polling */}
      <PaymentStatus orderId={orderId} />
    </div>
  );
}
