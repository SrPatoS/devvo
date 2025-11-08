import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const passwordResetModuleSchema: SchemaDefinition = {
  name: { type: String, required: true }
};

export type PasswordResetModule = {
  name: string;
};

export const PasswordResetModuleModel = applicationModel<PasswordResetModule>(
  "password-reset",
  passwordResetModuleSchema
);
