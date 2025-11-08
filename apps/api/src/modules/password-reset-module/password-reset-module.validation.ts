import z from "zod";

export const PasswordResetExampleValidationSchema = z.object({
  name: z.string().min(2),
});

export type PasswordResetExampleValidation = z.infer<typeof PasswordResetExampleValidationSchema>;
