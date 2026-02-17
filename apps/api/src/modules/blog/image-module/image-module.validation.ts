import z from "zod";

export const ImageExampleValidationSchema = z.object({
  name: z.string().min(2),
});

export type ImageExampleValidation = z.infer<typeof ImageExampleValidationSchema>;
