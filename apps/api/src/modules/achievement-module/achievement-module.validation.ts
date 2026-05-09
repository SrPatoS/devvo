import z from "zod";

export const AchievementExampleValidationSchema = z.object({
  name: z.string().min(2),
});

export type AchievementExampleValidation = z.infer<typeof AchievementExampleValidationSchema>;
