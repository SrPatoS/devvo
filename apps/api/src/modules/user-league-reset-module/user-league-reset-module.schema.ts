import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const userLeagueResetModuleSchema: SchemaDefinition = {
  name: { type: String, required: true }
};

export type UserLeagueResetModule = {
  name: string;
};

export const UserLeagueResetModuleModel = applicationModel<UserLeagueResetModule>(
  "user-league-reset",
  userLeagueResetModuleSchema
);
