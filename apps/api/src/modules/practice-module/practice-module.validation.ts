import z from "zod";

export const PracticeExampleValidationSchema = z.object({
  name: z.string().min(2),
});

export type PracticeExampleValidation = z.infer<typeof PracticeExampleValidationSchema>;
