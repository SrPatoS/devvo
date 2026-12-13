import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const userAchievementsModuleSchema: SchemaDefinition = {
  achievementId: { type: String, required: true, index: true },
  userId: { type: String, required: true, index: true },
  date: { type: Date, default: Date.now },
  hash: { type: String, required: true, unique: true }, // md5(userId + achievementId)
};

export type UserAchievementsModule = {
  _id: string;
  achievementId: string;
  userId: string;
  date: Date;
  hash: string;
};

export const UserAchievementsModuleModel =
  applicationModel<UserAchievementsModule>(
    "user-achievements",
    userAchievementsModuleSchema,
    true
  );
