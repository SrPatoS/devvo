import z from "zod";

export const UserLevelExampleValidationSchema = z.object({
  name: z.string().min(2),
});

export type UserLevelExampleValidation = z.infer<typeof UserLevelExampleValidationSchema>;
