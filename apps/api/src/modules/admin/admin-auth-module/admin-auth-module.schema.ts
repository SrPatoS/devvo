import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../../application/model/application.model.ts";

const adminAuthModuleSchema: SchemaDefinition = {
  userId: { type: String, required: true, unique: true },
};

export type AdminAuthModule = {
  userId: string;
};

export const AdminAuthModuleModel = applicationModel<AdminAuthModule>(
  "admin-auth",
  adminAuthModuleSchema
);
