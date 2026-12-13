import type { ApiResponse } from "../../../application/api/application.api.ts";
import {
  BadRequestError,
  ConflictError,
  NotFoundError,
} from "../../../application/error/application.error.ts";
import { HashHelper } from "../../../application/helper/hash.helper.ts";
import { AchievementModuleModel } from "../../achievement-module/achievement-module.schema.ts";
import { BannerResponseModuleModel } from "../../banner-response-module/banner-response-module.schema.ts";
import { UserAchievementsModuleCache } from "../../user-achievements-module/user-achievements-module.cache.ts";
import { UserAchievementsModuleModel } from "../../user-achievements-module/user-achievements-module.schema.ts";
import { UserModuleRecalculateLevelUseCase } from "../../user-module/use-cases/user-module-recalculate-level.usecase.ts";
import { UserModuleCache } from "../../user-module/user-module.cache.ts";
import { BannerModuleModel } from "../banner-module.schema.ts";

export class BannerCompleteUseCase {
  async handle(userId: string, bannerId: string): Promise<ApiResponse> {
    const now = new Date();
    const banner = await BannerModuleModel.findOne({
      _id: bannerId,
      isActive: true,
      $and: [
        { $or: [{ startsAt: null }, { startsAt: { $lte: now } }] },
        { $or: [{ endsAt: null }, { endsAt: { $gte: now } }] },
      ],
    });

    if (!banner) {
      throw new NotFoundError({ message: "Banner não encontrado." });
    }

    if (banner.rewardXp <= 0 && !banner.rewardAchievementRequirementCode) {
      throw new BadRequestError({
        message: "Este banner não possui recompensa para resgatar.",
      });
    }

    const hash = HashHelper.hashMd5(`${userId}-${bannerId}`);
    const existing = await BannerResponseModuleModel.findOne({ hash }).lean();
    if (existing) {
      throw new ConflictError({
        message: "Recompensa deste banner já foi resgatada.",
      });
    }

    let achievementId: string | null = null;

    if (banner.rewardAchievementRequirementCode) {
      const achievement = await AchievementModuleModel.findOne({
        requirementCode: banner.rewardAchievementRequirementCode,
        isActive: true,
      }).lean();

      if (achievement) {
        achievementId = achievement._id.toString();
        const achievementHash = HashHelper.hashMd5(
          `${userId}-${achievementId}`
        );

        await UserAchievementsModuleModel.updateOne(
          { hash: achievementHash },
          {
            $setOnInsert: {
              achievementId,
              userId,
              hash: achievementHash,
              date: new Date(),
            },
          },
          { upsert: true }
        );
      }
    }

    await BannerResponseModuleModel.create({
      bannerId,
      userId,
      respondedAt: new Date(),
      xpReward: banner.rewardXp,
      achievementId,
      hash,
    });

    await new UserModuleRecalculateLevelUseCase().handle(userId);

    const userCache = new UserModuleCache();
    const achievementsCache = new UserAchievementsModuleCache();
    await Promise.all([
      userCache.delete(`profile:${userId}`),
      achievementsCache.delete(`user_earned_${userId}`),
    ]);

    return {
      success: true,
      message: "Recompensa resgatada com sucesso.",
      data: {
        xpReward: banner.rewardXp,
        achievementId,
      },
    };
  }
}
