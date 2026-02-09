import z from "zod";

export const BetaTestValidationSchema = z.object({
  email: z.email(),
});

export type BetaTestExampleValidation = z.infer<
  typeof BetaTestValidationSchema
>;
