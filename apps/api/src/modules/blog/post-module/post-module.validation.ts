import z from "zod";

export const PostExampleValidationSchema = z.object({
  name: z.string().min(2),
});

export type PostExampleValidation = z.infer<typeof PostExampleValidationSchema>;
