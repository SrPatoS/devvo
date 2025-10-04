import type { SchemaDefinition, SchemaDefinitionType } from "mongoose";

export const UserModuleSchema: SchemaDefinition = {
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profilePicture: { type: String, required: false, default: null },
  device: { type: String, required: false, default: null },
};

export type UserModule = SchemaDefinitionType<typeof UserModuleSchema>;
