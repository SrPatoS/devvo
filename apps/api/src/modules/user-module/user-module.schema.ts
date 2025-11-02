import { type SchemaDefinition } from "mongoose";
import {
  applicationModel,
  type BaseProperties,
} from "../../application/model/application.model.ts";

export enum UserAuthOption {
  DEFAULT = "default",
  GOOGLE = "google",
}

export const UserModuleSchema: SchemaDefinition = {
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profilePicture: { type: String, required: false, default: null },
  device: { type: String, required: false, default: null },
  auth: {
    type: String,
    required: false,
    enum: UserAuthOption,
    default: "default",
  },
};

export type UserModule = {
  name: string;
  email: string;
  password: string;
  profilePicture?: string | null;
  device?: string | null;
  isActive: boolean;
  auth: UserAuthOption;
} & BaseProperties;

export const UserModuleModel = applicationModel<UserModule>(
  "user",
  UserModuleSchema
);
