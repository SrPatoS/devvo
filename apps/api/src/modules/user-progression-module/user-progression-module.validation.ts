import z from "zod";

export const UserProgressionExampleValidationSchema = z.object({
  name: z.string().min(2),
});

export type UserProgressionExampleValidation = z.infer<typeof UserProgressionExampleValidationSchema>;
