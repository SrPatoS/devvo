import { z } from "zod";

export const CreateUserValidationSchema = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string().min(6).max(128),
  profilePicture: z.url().optional(),
  device: z.string().optional(),
});

export const UpdateUserValidationSchema = z.object({
  name: z.string(),
  email: z.email(),
});

export type CreateUserInput = z.infer<typeof CreateUserValidationSchema>;
export type UpdateUserInput = z.infer<typeof UpdateUserValidationSchema>;
