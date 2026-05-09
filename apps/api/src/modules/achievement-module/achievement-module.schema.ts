import { Schema, type SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

export enum AchievementCategory {
  PROGRESSION = "PROGRESSION",
  STREAK = "STREAK",
  SOCIAL = "SOCIAL",
  SPECIAL = "SPECIAL",
}

export enum AchievementTier {
  BRONZE = "BRONZE",
  SILVER = "SILVER",
  GOLD = "GOLD",
  DIAMOND = "DIAMOND",
}

const achievementModuleSchema: SchemaDefinition = {
  title: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, required: true },
  category: {
    type: String,
    enum: Object.values(AchievementCategory),
    default: AchievementCategory.PROGRESSION,
  },
  tier: {
    type: String,
    enum: Object.values(AchievementTier),
    default: AchievementTier.BRONZE,
  },
  requirementCode: { type: String, required: true, index: true }, // unique code to identify the logic
  requirementValue: { type: Schema.Types.Mixed, required: true }, // e.g., 10 (for 10 units)
  xpReward: { type: Number, default: 0 },
  coinReward: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
};

export type AchievementModule = {
  _id: string;
  title: string;
  description: string;
  icon: string;
  category: AchievementCategory;
  tier: AchievementTier;
  requirementCode: string;
  requirementValue: any;
  xpReward: number;
  coinReward: number;
  isActive: boolean;
};

export const AchievementModuleModel = applicationModel<AchievementModule>(
  "achievement",
  achievementModuleSchema
);
