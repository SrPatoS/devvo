import z from "zod";

export const LessonExampleValidationSchema = z.object({
  name: z.string().min(2),
});

export type LessonExampleValidation = z.infer<typeof LessonExampleValidationSchema>;
