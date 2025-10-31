import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const userLevelModuleSchema: SchemaDefinition = {
  title: { type: String, required: true, unique: true },
  xpRequired: { type: Number, required: true },
  level: { type: Number, required: true, unique: true },
};

export type UserLevelModule = {
  title: string;
  xpRequired: number;
  level: number;
};

export const UserLevelModuleModel = applicationModel<UserLevelModule>(
  "user-level",
  userLevelModuleSchema
);
