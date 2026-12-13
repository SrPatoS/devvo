import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const bannerResponseModuleSchema: SchemaDefinition = {
  bannerId: { type: String, required: true, index: true },
  userId: { type: String, required: true, index: true },
  respondedAt: { type: Date, required: true, default: Date.now },
  xpReward: { type: Number, default: 0 },
  achievementId: { type: String, required: false, default: null },
};

export type BannerResponseModule = {
  _id: string;
  bannerId: string;
  userId: string;
  respondedAt: Date;
  xpReward: number;
  achievementId: string | null;
  hash: string;
};

export const BannerResponseModuleModel = applicationModel<BannerResponseModule>(
  "banner-response",
  bannerResponseModuleSchema,
  true
);
