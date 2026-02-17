"use server";

import { headers } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import { bindIpSchema } from "@/lib/validators/account";
import { logAudit } from "@/lib/services/audit";
import { COOLDOWN_DAYS } from "@/lib/constants";

interface LicenseResult {
  bound_ip: string;
  ip_changed_at: string;
}

export async function updateBoundIp(data: {
  licenseId: string;
  ip: string;
}): Promise<{ error: string } | { success: true; data: LicenseResult }> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "Não autenticado" };
  }

  // Validate input
  const result = bindIpSchema.safeParse(data);
  if (!result.success) {
    const firstError = result.error.issues[0]?.message ?? "Dados inválidos";
    return { error: firstError };
  }

  const { licenseId, ip } = result.data;

  // Fetch license via join with orders (RLS ensures user owns the order)
  const { data: license } = await supabase
    .from("licenses")
    .select("*, orders!inner(*)")
    .eq("id", licenseId)
    .single();

  if (!license) {
    return { error: "Licença não encontrada" };
  }

  // Check cooldown (30 days)
  if (license.ip_changed_at) {
    const lastChange = new Date(license.ip_changed_at);
    const cooldownEnd = new Date(lastChange);
    cooldownEnd.setDate(cooldownEnd.getDate() + COOLDOWN_DAYS);

    if (new Date() < cooldownEnd) {
      return { error: "Alteração de IP em cooldown. Tente novamente após 30 dias." };
    }
  }

  const now = new Date().toISOString();

  // Update bound IP
  const { error: updateError } = await supabase
    .from("licenses")
    .update({ bound_ip: ip, ip_changed_at: now })
    .eq("id", licenseId);

  if (updateError) {
    return { error: "Erro ao vincular IP" };
  }

  // Get client IP for audit
  const headersList = await headers();
  const clientIp =
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ?? null;

  // Audit log
  await logAudit(user.id, "license.ip_changed", {
    entity: "licenses",
    entity_id: licenseId,
    ip_address: clientIp,
    old_ip: license.bound_ip,
    new_ip: ip,
  });

  return {
    success: true,
    data: {
      bound_ip: ip,
      ip_changed_at: now,
    },
  };
}
