import type { SchemaDefinition, SchemaDefinitionType } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

export const UserModuleSchema: SchemaDefinition = {
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profilePicture: { type: String, required: false, default: null },
  device: { type: String, required: false, default: null },
};

export type UserModule = SchemaDefinitionType<typeof UserModuleSchema>;

export const UserModuleModel = applicationModel<UserModule>(
  "user",
  UserModuleSchema
);
