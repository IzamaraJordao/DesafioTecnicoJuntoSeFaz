
import { z } from "zod";

export const checkoutSchema = z.object({
  name: z
    .string()
    .min(3, "Informe seu nome completo."),

  email: z
    .string()
    .email("Informe um e-mail válido."),

  paymentMethod: z.enum(["pix", "credit_card"], {
    error: "Selecione uma forma de pagamento.",
  }),
});

export type CheckoutFormData = z.infer<
  typeof checkoutSchema
>;
