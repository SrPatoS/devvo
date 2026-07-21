import z from "zod";

const DeviceInfoSchema = z.object({
  model: z.string().optional(),
  os: z.string().optional(),
  osVersion: z.string().optional(),
}).optional();

export const AuthLoginValidationSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  device: DeviceInfoSchema,
});

export const AuthRefreshValidationSchema = z.object({
  refreshToken: z.string(),
  expiredAccessToken: z.string(),
});

export const GoogleAuthValidationSchema = z.object({
  token: z.string().optional(),
  accessToken: z.string().optional(),
  device: DeviceInfoSchema,
}).refine((data) => Boolean(data.token || data.accessToken), {
  message: "É necessário informar um token do Google",
});

export const AuthLogoutValidationSchema = z.object({
  refreshToken: z.string(),
});

export type BaseInformation = {
  ip: string;
  userAgent: string;
};

export type AuthLoginValidation = z.infer<typeof AuthLoginValidationSchema> &
  BaseInformation;
export type AuthRefreshValidation = z.infer<
  typeof AuthRefreshValidationSchema
> &
  BaseInformation;
export type AuthLogoutValidation = z.infer<typeof AuthLogoutValidationSchema>;
