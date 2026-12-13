import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const userProgressionModuleSchema: SchemaDefinition = {
  name: { type: String, required: true },
  date: { type: Date, required: true },
  userId: { type: String, required: true, index: true },
  levelId: { type: String, required: false, default: null, index: true },
  level: { type: Number, required: false, default: 1 },
  xp: { type: Number, required: false, default: 0 },
  stars: { type: Number, required: false, default: 0 },
  levelTitle: { type: String, required: false, default: null },
  leagueId: { type: String, required: false, default: null, index: true },
  leagueTitle: { type: String, required: false, default: null },
};

export type UserProgressionModule = {
  name: string;
  date: Date;
  userId: string;
  levelId: string | null;
  level: number;
  xp: number;
  stars: number;
  levelTitle: string | null;
  leagueId: string | null;
  leagueTitle: string | null;
};

export const UserProgressionModuleModel =
  applicationModel<UserProgressionModule>(
    "user-progression",
    userProgressionModuleSchema
  );
