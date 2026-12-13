import z from "zod";

const AnswerValidationSchema = z.object({
  questionOrder: z.number(),
  questionText: z.string(),
  selectedAnswerIndex: z.number(),
  selectedAnswerText: z.string(),
  isCorrect: z.boolean(),
});

export const PracticeResultValidationSchema = z.object({
  unitId: z.string(),
  lessonId: z.string(),
  practiceId: z.string(),
  score: z.number().min(0).max(100),
  stars: z.number().min(0).max(3),
  xpEarned: z.number().min(0),
  answers: z.array(AnswerValidationSchema).min(1),
  date: z.preprocess((arg) => {
    if (typeof arg === "string" || arg instanceof Date) {
      return new Date(arg);
    }
  }, z.date()),
});

export type PracticeResultValidation = z.infer<
  typeof PracticeResultValidationSchema
>;

export interface AdherenceResult {
  completedCount: number;
  notCompletedCount: number;
  adherence: number;
}
