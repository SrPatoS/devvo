import z from "zod";

export const UserLeagueResetExampleValidationSchema = z.object({
  name: z.string().min(2),
});

export type UserLeagueResetExampleValidation = z.infer<typeof UserLeagueResetExampleValidationSchema>;
