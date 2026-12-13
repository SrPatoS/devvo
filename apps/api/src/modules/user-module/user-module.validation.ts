import { z } from "zod";

const DeviceInfoSchema = z.object({
  model: z.string().optional(),
  os: z.string().optional(),
  osVersion: z.string().optional(),
}).optional();

export const CreateUserValidationSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6),
  device: DeviceInfoSchema,
});

export type CreateUserInput = z.infer<typeof CreateUserValidationSchema>;

export const ChangePasswordValidationSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z.string().min(6),
});

export const UpdateProfileValidationSchema = z.object({
  name: z.string().min(3).optional(),
  username: z.string().min(3).optional(),
  bio: z.string().optional(),
  dailyGoal: z.number().min(10).max(1000).optional(),
  interestedLanguages: z.array(z.string()).optional(),
  difficultyLevel: z.enum(["BEGINNER", "INTERMEDIATE", "ADVANCED"]).optional(),
  profilePicture: z.string().optional(),
});

export const UpdatePushTokenValidationSchema = z.object({
  pushToken: z.string().min(1),
});

export type UserImpulseResponse = {
  lastConcludedAt: Date | null;
  isStreakActiveToday: boolean;
  currentStreak: number;
  streakHistory: boolean[];
};
