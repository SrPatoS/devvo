import z from "zod";

export const AdminLessonCreateValidationSchema = z.object({
  title: z.string().min(1, "Título é obrigatório"),
  unitId: z.string().min(1, "unitId é obrigatório"),
  unitTitle: z.string().min(1, "unitTitle é obrigatório"),
  practiceText: z.string().optional(),
  practiceXP: z.number().int().min(0).optional(),
  practiceExercises: z.number().int().min(0).optional(),
});

export const AdminLessonUpdateValidationSchema = AdminLessonCreateValidationSchema.partial();

export type AdminLessonCreatePayload = z.infer<typeof AdminLessonCreateValidationSchema>;
export type AdminLessonUpdatePayload = z.infer<typeof AdminLessonUpdateValidationSchema>;
