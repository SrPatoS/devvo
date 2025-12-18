import z from "zod";

export const AdminDashboardExampleValidationSchema = z.object({
  name: z.string().min(2),
});

export type AdminDashboardExampleValidation = z.infer<typeof AdminDashboardExampleValidationSchema>;
