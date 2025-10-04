import { z } from "zod";

export const CreateUserValidationSchema = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string().min(6),
  profilePicture: z.url().optional(),
  device: z.string().optional(),
});

export type CreateUserInput = z.infer<typeof CreateUserValidationSchema>;
