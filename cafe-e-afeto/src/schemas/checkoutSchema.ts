import { z } from "zod";

export const checkoutSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Informe seu nome completo.")
    .refine((name) => name.split(/\s+/).length >= 2, "Informe nome e sobrenome."),
  email: z.string().trim().email("Informe um e-mail válido."),
  paymentMethod: z.enum(["pix", "credit_card"], {
    error: "Selecione uma forma de pagamento.",
  }),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;
