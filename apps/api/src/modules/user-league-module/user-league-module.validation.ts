import z from "zod";

export const UserLeagueExampleValidationSchema = z.object({
  name: z.string().min(2),
});

export type UserLeagueExampleValidation = z.infer<typeof UserLeagueExampleValidationSchema>;
