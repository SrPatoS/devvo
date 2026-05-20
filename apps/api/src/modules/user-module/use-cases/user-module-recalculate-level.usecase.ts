import { logger } from "../../../logger.ts";
import { BannerResponseModuleModel } from "../../banner-response-module/banner-response-module.schema.ts";
import { PracticeResultModuleModel } from "../../practice-result-module/practice-result-module.schema.ts";
import { UserLevelModuleModel } from "../../user-level-module/user-level-module.schema.ts";
import { UserModuleCache } from "../user-module.cache.ts";
import { UserModuleModel } from "../user-module.schema.ts";

export class UserModuleRecalculateLevelUseCase {
  private readonly userModuleCache: UserModuleCache;

  constructor() {
    this.userModuleCache = new UserModuleCache();
  }

  async handle(userId: string) {
    const practiceTotals = await PracticeResultModuleModel.aggregate([
      { $match: { isActive: true, userId } },
      {
        $group: {
          _id: "$userId",
          xpEarned: { $sum: "$xpEarned" },
          stars: { $sum: "$stars" },
        },
      },
    ])
      .exec()
      .then((res) => (res.length ? res[0] : null))
      .catch((err) => {
        logger.error("Error in aggregating practice results:", err);
        return null;
      });

    const bannerTotals = await BannerResponseModuleModel.aggregate([
      { $match: { isActive: true, userId } },
      {
        $group: {
          _id: "$userId",
          xpReward: { $sum: "$xpReward" },
        },
      },
    ])
      .exec()
      .then((res) => (res.length ? res[0] : null))
      .catch((err) => {
        logger.error("Error in aggregating banner rewards:", err);
        return null;
      });

    const xp = (practiceTotals?.xpEarned ?? 0) + (bannerTotals?.xpReward ?? 0);
    const stars = Math.trunc((practiceTotals?.stars ?? 0) * 10) / 10;

    const level = await UserLevelModuleModel.findOne({
      xpRequired: { $lte: xp },
    })
      .sort({ xpRequired: -1 })
      .lean();

    await UserModuleModel.updateOne(
      {
        _id: userId,
      },
      {
        $set: {
          level: level?.level ?? 1,
          levelId: level?._id ?? null,
          levelTitle: level?.title ?? null,
          xp,
          stars,
        },
      }
    ).exec();

    // Invalidate profile cache to ensure fresh data on next request
    try {
      await this.userModuleCache.delete(`profile:${userId}`);
    } catch (error) {
      console.error("Error invalidating profile cache:", error);
    }
  }
}
