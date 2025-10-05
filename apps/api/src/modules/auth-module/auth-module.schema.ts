import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const authModuleSchema: SchemaDefinition = {
  userId: { type: String, required: true, index: true },
  ip: { type: String, required: true },
  userAgent: { type: String, required: true },
  refreshToken: { type: String, required: true },
  expiresAt: { type: Date, required: true },
  isValid: { type: Boolean, default: true },
};

export type AuthModule = {
  userId: string;
  ip: string;
  userAgent: string;
  refreshToken: string;
  expiresAt: Date;
  isValid: boolean;
};

export const AuthModuleModel = applicationModel<AuthModule>(
  "auth",
  authModuleSchema
);
