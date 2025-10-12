import z from "zod";

export const UnitReportExampleValidationSchema = z.object({
  name: z.string().min(2),
});

export type UnitReportExampleValidation = z.infer<typeof UnitReportExampleValidationSchema>;
