import z from "zod";

export const AdminUnitCreateValidationSchema = z.object({
  title: z.string().min(1, "Título é obrigatório"),
  icon: z.string().min(1, "Ícone é obrigatório"),
  color: z.string().min(1, "Cor é obrigatória"),
  prerequisiteUnitId: z.string().nullable().optional(),
  description: z.string().optional(),
  order: z.number().int().min(1, "Ordem deve ser válida"),
  difficultyLevel: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]),
  language: z.string().min(1, "Idioma é obrigatório"),
  languageId: z.string().min(1, "Idioma ID é obrigatório"),
  isActive: z.boolean().optional(),
});

export const AdminUnitUpdateValidationSchema = AdminUnitCreateValidationSchema.partial();

export type AdminUnitCreatePayload = z.infer<typeof AdminUnitCreateValidationSchema>;
export type AdminUnitUpdatePayload = z.infer<typeof AdminUnitUpdateValidationSchema>;
