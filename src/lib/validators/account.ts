import { z } from "zod/v4";

export const ipv4Schema = z
  .string()
  .regex(
    /^(?:(?:25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(?:25[0-5]|2[0-4]\d|[01]?\d\d?)$/,
    "Endereço IPv4 inválido"
  );

export const bindIpSchema = z.object({
  licenseId: z.uuid("ID de licença inválido"),
  ip: ipv4Schema,
});

export type BindIpFormData = z.infer<typeof bindIpSchema>;
