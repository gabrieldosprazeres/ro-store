import { NextResponse } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import {
  verifyWebhookToken,
  parseWebhookEvent,
} from "@/lib/integrations/asaas/webhooks";
import { logAudit } from "@/lib/services/audit";

export async function POST(request: Request) {
  try {
    const token = request.headers.get("asaas-access-token");
    if (!verifyWebhookToken(token)) {
      return NextResponse.json({ received: true }, { status: 200 });
    }

    const body = await request.json();
    const event = parseWebhookEvent(body);
    if (!event) {
      return NextResponse.json({ received: true }, { status: 200 });
    }

    const supabase = await createServiceClient();
    const paymentId = event.payment.id;

    if (
      event.event === "PAYMENT_CONFIRMED" ||
      event.event === "PAYMENT_RECEIVED"
    ) {
      // Check idempotency
      const { data: order } = await supabase
        .from("orders")
        .select("id, status, user_id")
        .eq("payment_id", paymentId)
        .single();

      if (!order || order.status === "paid") {
        return NextResponse.json({ received: true }, { status: 200 });
      }

      // Update to paid — DB trigger generates license_key automatically
      await supabase
        .from("orders")
        .update({ status: "paid" })
        .eq("id", order.id);

      await logAudit(order.user_id, "order.paid", {
        entity: "orders",
        entity_id: order.id,
        payment_id: paymentId,
      });
    }

    if (
      event.event === "PAYMENT_OVERDUE" ||
      event.event === "PAYMENT_DELETED"
    ) {
      const { data: order } = await supabase
        .from("orders")
        .select("id, status, user_id")
        .eq("payment_id", paymentId)
        .single();

      if (!order || order.status !== "pending") {
        return NextResponse.json({ received: true }, { status: 200 });
      }

      await supabase
        .from("orders")
        .update({
          status: "cancelled",
          cancelled_at: new Date().toISOString(),
        })
        .eq("id", order.id);

      await logAudit(order.user_id, "order.cancelled", {
        entity: "orders",
        entity_id: order.id,
        payment_id: paymentId,
        reason: event.event,
      });
    }
  } catch (err) {
    console.error("Webhook error:", err);
  }

  // Always return 200 to prevent Asaas retries
  return NextResponse.json({ received: true }, { status: 200 });
}
