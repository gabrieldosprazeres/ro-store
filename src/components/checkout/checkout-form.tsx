"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { QrCode, Lock, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { checkoutSchema, type CheckoutFormData } from "@/lib/validators/checkout";
import { createCheckout } from "@/lib/actions/checkout";
import { formatCurrency } from "@/lib/utils";
import { PixPayment } from "./pix-payment";

interface CheckoutFormProps {
  productSlug: string;
  price: number;
  defaultCpf?: string;
  defaultName?: string;
}

interface PixData {
  orderId: string;
  pixQrCode: string;
  pixPayload: string;
  pixExpirationDate: string;
}

function formatCpfInput(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9)
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

export function CheckoutForm({
  productSlug,
  price,
  defaultCpf,
  defaultName,
}: CheckoutFormProps) {
  const [pixData, setPixData] = useState<PixData | null>(null);

  const [termsAccepted, setTermsAccepted] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      productSlug,
      customerName: defaultName ?? "",
      cpf: defaultCpf ?? "",
      termsAccepted: false,
    },
  });

  async function onSubmit(data: CheckoutFormData) {
    const result = await createCheckout(data);

    if ("error" in result) {
      toast.error(result.error);
      return;
    }

    setPixData(result.data);
  }

  if (pixData) {
    return (
      <PixPayment
        orderId={pixData.orderId}
        qrCode={pixData.pixQrCode}
        payload={pixData.pixPayload}
        expirationDate={pixData.pixExpirationDate}
        amount={price}
      />
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <input type="hidden" {...register("productSlug")} />

      <div className="space-y-2">
        <Label htmlFor="customerName">Nome completo *</Label>
        <Input
          id="customerName"
          placeholder="Seu nome completo"
          {...register("customerName")}
        />
        {errors.customerName && (
          <p className="text-sm text-destructive">
            {errors.customerName.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="cpf">CPF *</Label>
        <Input
          id="cpf"
          placeholder="000.000.000-00"
          {...register("cpf", {
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
              const formatted = formatCpfInput(e.target.value);
              setValue("cpf", formatted, { shouldValidate: false });
            },
          })}
        />
        {errors.cpf && (
          <p className="text-sm text-destructive">{errors.cpf.message}</p>
        )}
      </div>

      <div className="flex items-start gap-3">
        <Checkbox
          id="termsAccepted"
          checked={termsAccepted}
          onCheckedChange={(checked) => {
            const value = !!checked;
            setTermsAccepted(value);
            setValue("termsAccepted", value, { shouldValidate: true });
          }}
        />
        <Label htmlFor="termsAccepted" className="text-sm leading-relaxed">
          Declaro que este é um produto digital de consumo imediato e que
          estou ciente de que não há direito de arrependimento após a entrega
          da licença, conforme o Art. 49 do CDC.
        </Label>
      </div>
      {errors.termsAccepted && (
        <p className="text-sm text-destructive">
          {errors.termsAccepted.message}
        </p>
      )}

      <Button
        type="submit"
        size="lg"
        className="w-full gap-2 text-base"
        disabled={isSubmitting}
      >
        {isSubmitting ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : (
          <QrCode className="h-5 w-5" />
        )}
        {isSubmitting
          ? "Gerando Pix..."
          : `Pagar com Pix — ${formatCurrency(price)}`}
      </Button>

      <p className="flex items-center justify-center gap-1 text-xs text-muted-foreground">
        <Lock className="h-3 w-3" />
        Pagamento seguro
      </p>
    </form>
  );
}
