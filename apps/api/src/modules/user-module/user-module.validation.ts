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

export const UpdateProfileValidationSchema = z.object({
  name: z.string().optional(),
  username: z.string().optional(),
  bio: z.string().optional(),
});

export const ChangePasswordValidationSchema = z.object({
  currentPassword: z.string().min(6),
  newPassword: z.string().min(6).max(128),
});

export type CreateUserInput = z.infer<typeof CreateUserValidationSchema>;
export type UpdateUserInput = z.infer<typeof UpdateUserValidationSchema>;
export type UpdateProfileInput = z.infer<typeof UpdateProfileValidationSchema>;
export type ChangePasswordInput = z.infer<typeof ChangePasswordValidationSchema>;
