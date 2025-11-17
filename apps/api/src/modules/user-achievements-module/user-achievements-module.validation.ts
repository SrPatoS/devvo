import z from "zod";

export const UserAchievementsExampleValidationSchema = z.object({
  name: z.string().min(2),
});

export type UserAchievementsExampleValidation = z.infer<typeof UserAchievementsExampleValidationSchema>;
