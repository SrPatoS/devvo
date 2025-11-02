import z from "zod";

export const AuthLoginValidationSchema = z.object({
  email: z.email(),
  password: z.string().min(6),
});

export const AuthRefreshValidationSchema = z.object({
  refreshToken: z.string(),
  expiredAccessToken: z.string(),
});

export const GoogleAuthValidationSchema = z.object({
  token: z.string(),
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
