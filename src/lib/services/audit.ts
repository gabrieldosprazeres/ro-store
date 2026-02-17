import { createServiceClient } from "@/lib/supabase/server";

export async function logAudit(
  userId: string | null,
  action: string,
  metadata: Record<string, unknown> = {}
) {
  const supabase = await createServiceClient();
  await supabase.from("audit_logs").insert({
    user_id: userId,
    action,
    entity: metadata.entity as string | undefined,
    entity_id: metadata.entity_id as string | undefined,
    metadata,
  });
}
