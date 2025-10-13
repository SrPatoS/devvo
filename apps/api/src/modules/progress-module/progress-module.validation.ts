import z from "zod";

export const ProgressExampleValidationSchema = z.object({
  name: z.string().min(2),
});

export type ProgressExampleValidation = z.infer<typeof ProgressExampleValidationSchema>;
