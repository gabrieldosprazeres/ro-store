import { z } from "zod/v4";
import { cpfSchema } from "./auth";

export const checkoutSchema = z.object({
  productSlug: z.string().min(1),
  customerName: z
    .string()
    .min(3, "Nome deve ter pelo menos 3 caracteres")
    .max(100),
  cpf: cpfSchema,
  termsAccepted: z
    .boolean()
    .refine((val) => val === true, {
      message: "Você precisa aceitar os termos de uso",
    }),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;
