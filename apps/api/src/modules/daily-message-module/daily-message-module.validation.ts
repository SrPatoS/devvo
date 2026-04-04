import z from "zod";

export const DailyMessageExampleValidationSchema = z.object({
  name: z.string().min(2),
});

export type DailyMessageExampleValidation = z.infer<typeof DailyMessageExampleValidationSchema>;
