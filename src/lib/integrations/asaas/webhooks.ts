import type { AsaasWebhookEvent } from "./types";

export function verifyWebhookToken(token: string | null): boolean {
  if (!token) return false;
  return token === process.env.ASAAS_WEBHOOK_TOKEN;
}

export function parseWebhookEvent(body: unknown): AsaasWebhookEvent | null {
  const event = body as AsaasWebhookEvent;
  if (!event?.event || !event?.payment?.id) {
    return null;
  }
  return event;
}
