import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

export enum BannerPlacement {
  HOME_TOP = "HOME_TOP",
}

const bannerModuleSchema: SchemaDefinition = {
  title: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, required: false, default: "Megaphone" },
  ctaLabel: { type: String, required: true },
  actionUrl: { type: String, required: true },
  placement: {
    type: String,
    enum: Object.values(BannerPlacement),
    default: BannerPlacement.HOME_TOP,
    index: true,
  },
  priority: { type: Number, default: 0 },
  startsAt: { type: Date, required: false, default: null },
  endsAt: { type: Date, required: false, default: null },
  rewardXp: { type: Number, default: 0 },
  rewardAchievementRequirementCode: {
    type: String,
    required: false,
    default: null,
  },
  rewardLabel: { type: String, required: false, default: null },
  backgroundColor: { type: String, required: false, default: null },
  accentColor: { type: String, required: false, default: null },
};

export type BannerModule = {
  _id: string;
  title: string;
  description: string;
  icon: string;
  ctaLabel: string;
  actionUrl: string;
  placement: BannerPlacement;
  priority: number;
  startsAt: Date | null;
  endsAt: Date | null;
  rewardXp: number;
  rewardAchievementRequirementCode: string | null;
  rewardLabel: string | null;
  backgroundColor: string | null;
  accentColor: string | null;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export const BannerModuleModel = applicationModel<BannerModule>(
  "banner",
  bannerModuleSchema
);
