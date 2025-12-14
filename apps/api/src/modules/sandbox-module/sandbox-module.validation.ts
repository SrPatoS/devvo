import z from "zod";

export const SandboxRunValidationSchema = z.object({
  language: z.string().min(1),
  code: z.string().min(1),
});

export type SandboxRunValidation = z.infer<typeof SandboxRunValidationSchema>;
