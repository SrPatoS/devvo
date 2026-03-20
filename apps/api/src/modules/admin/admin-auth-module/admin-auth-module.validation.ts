import z from "zod";

export const AdminAuthRequestCodeValidationSchema = z.object({
  email: z.string().email(),
});

export type AdminAuthRequestCodePayload = z.infer<
  typeof AdminAuthRequestCodeValidationSchema
>;

export const AdminAuthLoginValidationSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8).max(100),
});


export type AdminAuthPayload = z.infer<typeof AdminAuthLoginValidationSchema>;
