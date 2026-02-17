// Asaas API v3 types

export interface CreateCustomerRequest {
  name: string;
  cpfCnpj: string;
}

export interface AsaasCustomer {
  id: string;
  name: string;
  cpfCnpj: string;
}

export interface CreatePixPaymentRequest {
  customer: string;
  billingType: "PIX";
  value: number; // in BRL (reais), e.g. 49.90
  description: string;
  externalReference: string;
  dueDate: string; // YYYY-MM-DD
}

export interface AsaasPayment {
  id: string;
  status: string;
  value: number;
  billingType: string;
  externalReference: string;
  dueDate: string;
  invoiceUrl: string;
}

export interface AsaasPixQrCode {
  encodedImage: string; // base64 PNG
  payload: string; // copia e cola
  expirationDate: string; // ISO datetime
}

export type AsaasWebhookEventType =
  | "PAYMENT_CONFIRMED"
  | "PAYMENT_RECEIVED"
  | "PAYMENT_OVERDUE"
  | "PAYMENT_DELETED"
  | "PAYMENT_REFUNDED";

export interface AsaasWebhookEvent {
  event: AsaasWebhookEventType;
  payment: {
    id: string;
    status: string;
    value: number;
    externalReference: string;
  };
}
