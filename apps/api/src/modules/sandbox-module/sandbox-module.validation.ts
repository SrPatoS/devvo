import z from "zod";

export const SandboxRunValidationSchema = z.object({
  language: z.string().min(1),
  code: z.string().min(1),
});

export const SandboxSubmitValidationSchema = z.object({
  challengeId: z.string().min(1),
  language: z.string().min(1),
  code: z.string().min(1),
});

export type SandboxRunValidation = z.infer<typeof SandboxRunValidationSchema>;
export type SandboxSubmitValidation = z.infer<typeof SandboxSubmitValidationSchema>;
