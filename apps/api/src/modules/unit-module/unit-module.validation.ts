import z from "zod";

export const UnitExampleValidationSchema = z.object({
  name: z.string().min(2),
});

export type UnitExampleValidation = z.infer<typeof UnitExampleValidationSchema>;
