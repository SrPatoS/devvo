import z from "zod";

export const PasswordResetSendCodeSchema = z.object({
  email: z.email(),
});

export const PasswordResetSchema = z.object({
  code: z.string().min(6).max(6),
  email: z.email(),
  newPassword: z.string().min(6).max(128),
});

export type PasswordResetSendCode = z.infer<typeof PasswordResetSendCodeSchema>;
export type PasswordReset = z.infer<typeof PasswordResetSchema>;
