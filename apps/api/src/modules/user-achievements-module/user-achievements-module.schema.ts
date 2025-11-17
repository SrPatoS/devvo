import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const userAchievementsModuleSchema: SchemaDefinition = {
  title: { type: String, required: true },
  userId: { type: String, required: true },
  practiceId: { type: String, required: true },
  icon: { type: String, required: true },
  date: { type: Date, required: true },
};

export type UserAchievementsModule = {
  name: string;
};

export const UserAchievementsModuleModel =
  applicationModel<UserAchievementsModule>(
    "user-achievements",
    userAchievementsModuleSchema
  );
