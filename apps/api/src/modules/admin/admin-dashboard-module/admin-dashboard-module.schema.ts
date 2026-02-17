import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../../application/model/application.model.ts";

const adminDashboardModuleSchema: SchemaDefinition = {
  name: { type: String, required: true }
};

export type AdminDashboardModule = {
  name: string;
};

export const AdminDashboardModuleModel = applicationModel<AdminDashboardModule>(
  "dashboard",
  adminDashboardModuleSchema
);
