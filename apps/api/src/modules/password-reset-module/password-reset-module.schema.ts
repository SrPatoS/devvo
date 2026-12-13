import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const passwordResetModuleSchema: SchemaDefinition = {
  userId: { type: String, required: true },
  date: { type: Date, required: true, default: Date.now },
  ip: { type: String, required: true },
  code: { type: String, required: true },
};

export type PasswordResetModule = {
  userId: string;
  date: Date;
  ip: string;
  code: string;
};

export const PasswordResetModuleModel = applicationModel<PasswordResetModule>(
  "password-reset",
  passwordResetModuleSchema
);
