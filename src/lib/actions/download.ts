"use server";

import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { logAudit } from "@/lib/services/audit";
import { MAX_DOWNLOADS } from "@/lib/constants";

interface DownloadResult {
  url: string;
  remaining: number;
}

export async function generateDownloadUrl(
  orderId: string
): Promise<{ error: string } | { success: true; data: DownloadResult }> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Não autenticado" };
  }

  // Fetch order with product (RLS ensures user can only access own orders)
  const { data: order } = await supabase
    .from("orders")
    .select("*, products(*)")
    .eq("id", orderId)
    .eq("status", "paid")
    .single();

  if (!order) {
    return { error: "Pedido não encontrado ou não está pago" };
  }

  // Count existing downloads
  const { count } = await supabase
    .from("downloads")
    .select("*", { count: "exact", head: true })
    .eq("order_id", orderId);

  const currentDownloads = count ?? 0;

  if (currentDownloads >= MAX_DOWNLOADS) {
    return { error: "Limite de downloads atingido" };
  }

  // Generate signed URL (10 minutes)
  const { data: signedUrlData, error: storageError } = await supabase.storage
    .from("product-files")
    .createSignedUrl(order.products.file_path, 600);

  if (storageError || !signedUrlData?.signedUrl) {
    return { error: "Erro ao gerar link de download" };
  }

  // Get client IP
  const headersList = await headers();
  const clientIp =
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const userAgent = headersList.get("user-agent") ?? null;

  // Record download
  await supabase.from("downloads").insert({
    order_id: orderId,
    user_id: user.id,
    ip_address: clientIp,
    user_agent: userAgent,
  });

  // Audit log
  await logAudit(user.id, "download.created", {
    entity: "downloads",
    entity_id: orderId,
    ip_address: clientIp,
    product_id: order.product_id,
    download_number: currentDownloads + 1,
  });

  return {
    success: true,
    data: {
      url: signedUrlData.signedUrl,
      remaining: MAX_DOWNLOADS - currentDownloads - 1,
    },
  };
}
