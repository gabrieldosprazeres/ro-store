"use server";

import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { checkoutSchema } from "@/lib/validators/checkout";
import {
  findCustomerByCpf,
  createCustomer,
  createPixPayment,
  getPixQrCode,
} from "@/lib/integrations/asaas/client";
import { logAudit } from "@/lib/services/audit";

interface CheckoutResult {
  orderId: string;
  pixQrCode: string;
  pixPayload: string;
  pixExpirationDate: string;
}

export async function createCheckout(data: {
  productSlug: string;
  customerName: string;
  cpf: string;
  termsAccepted: boolean;
}): Promise<{ error: string } | { success: true; data: CheckoutResult }> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Não autenticado" };
  }

  const result = checkoutSchema.safeParse(data);
  if (!result.success) {
    const firstError = result.error.issues[0]?.message ?? "Dados inválidos";
    return { error: firstError };
  }

  const { productSlug, customerName, cpf } = result.data;

  // Get client IP for terms acceptance
  const headersList = await headers();
  const clientIp =
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;

  // Fetch product
  const { data: product } = await supabase
    .from("products")
    .select("*")
    .eq("slug", productSlug)
    .eq("is_active", true)
    .single();

  if (!product) {
    return { error: "Produto não encontrado" };
  }

  try {
    // Find or create Asaas customer
    let customer = await findCustomerByCpf(cpf);
    if (!customer) {
      customer = await createCustomer({ name: customerName, cpfCnpj: cpf });
    }

    // Create Pix payment (convert cents to BRL)
    const today = new Date().toISOString().split("T")[0];
    const payment = await createPixPayment({
      customer: customer.id,
      billingType: "PIX",
      value: product.price / 100,
      description: `RO Store - ${product.title}`,
      externalReference: `${user.id}:${product.id}`,
      dueDate: today,
    });

    // Get QR Code
    const qrCode = await getPixQrCode(payment.id);

    // Insert order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        user_id: user.id,
        product_id: product.id,
        product_title: product.title,
        amount: product.price,
        status: "pending",
        payment_id: payment.id,
        payment_method: "pix",
        terms_accepted_at: new Date().toISOString(),
        terms_ip: clientIp,
      })
      .select("id")
      .single();

    if (orderError || !order) {
      return { error: "Erro ao criar pedido" };
    }

    // Audit logs
    await logAudit(user.id, "terms.accepted", {
      entity: "orders",
      entity_id: order.id,
      ip_address: clientIp,
    });
    await logAudit(user.id, "order.created", {
      entity: "orders",
      entity_id: order.id,
      product_id: product.id,
      payment_id: payment.id,
    });

    return {
      success: true,
      data: {
        orderId: order.id,
        pixQrCode: qrCode.encodedImage,
        pixPayload: qrCode.payload,
        pixExpirationDate: qrCode.expirationDate,
      },
    };
  } catch (err) {
    console.error("Checkout error:", err);
    return { error: "Erro ao processar pagamento. Tente novamente." };
  }
}
