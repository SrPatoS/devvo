import z from "zod";

const QuestionSchema = z.object({
  type: z.enum(["MULTIPLE_CHOICE", "FILL_IN_THE_BLANK", "TRUE_FALSE"]),
  question: z.string().min(1),
  code: z.string().optional(),
  options: z.array(z.string()).optional(),
  correctAnswer: z.union([z.number(), z.string()]),
  explanation: z.string().min(1),
  order: z.number().int().min(0),
});

export const AdminPracticeCreateValidationSchema = z.object({
  title: z.string().min(1, "Título é obrigatório"),
  lessonId: z.string().min(1, "lessonId é obrigatório"),
  questions: z.array(QuestionSchema).default([]),
  achievements: z.array(z.object({ name: z.string(), icon: z.string() })).optional(),
});

export const AdminPracticeUpdateValidationSchema = AdminPracticeCreateValidationSchema.partial();

export type AdminPracticeCreatePayload = z.infer<typeof AdminPracticeCreateValidationSchema>;
export type AdminPracticeUpdatePayload = z.infer<typeof AdminPracticeUpdateValidationSchema>;
