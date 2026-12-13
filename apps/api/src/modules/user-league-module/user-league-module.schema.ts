import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const userLeagueModuleSchema: SchemaDefinition = {
  title: { type: String, required: true, unique: true },
  minXp: { type: Number, required: true },
  maxXp: { type: Number, required: true },
  order: { type: Number, required: true, unique: true },
};

export type UserLeagueModule = {
  title: string;
  minXp: number;
  maxXp: number;
  order: number;
};

export const UserLeagueModuleModel = applicationModel<UserLeagueModule>(
  "user-league",
  userLeagueModuleSchema
);
