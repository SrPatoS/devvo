import z from "zod";

export const NewsletterSubscribeValidationSchema = z.object({
  email: z.string().email("Email inválido"),
});

export type NewsletterSubscribeValidation = z.infer<typeof NewsletterSubscribeValidationSchema>;
