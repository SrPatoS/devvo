import { type SchemaDefinition } from "mongoose";
import {
  applicationModel,
  type BaseProperties,
} from "../../application/model/application.model.ts";

export const UserModuleSchema: SchemaDefinition = {
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profilePicture: { type: String, required: false, default: null },
  device: { type: String, required: false, default: null },
};

export type UserModule = {
  name: string;
  email: string;
  password: string;
  profilePicture?: string | null;
  device?: string | null;
  isActive: boolean;
} & BaseProperties;

export const UserModuleModel = applicationModel<UserModule>(
  "user",
  UserModuleSchema
);
