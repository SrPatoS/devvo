import z from "zod";

export const PasswordResetSendCodeSchema = z.object({
  email: z.string().min(2),
});

export type PasswordResetSendCode = z.infer<typeof PasswordResetSendCodeSchema>;
