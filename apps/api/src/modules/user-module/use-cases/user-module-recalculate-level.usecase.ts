import { logger } from "../../../logger.ts";
import { PracticeResultModuleModel } from "../../practice-result-module/practice-result-module.schema.ts";
import { UserModuleModel } from "../user-module.schema.ts";
import { UserModuleCache } from "../user-module.cache.ts";

export class UserModuleRecalculateLevelUseCase {
  private readonly userModuleCache: UserModuleCache;

  constructor() {
    this.userModuleCache = new UserModuleCache();
  }

  async handle(userId: string) {
    const result = await PracticeResultModuleModel.aggregate([
      {
        $match: {
          isActive: true,
          userId: userId,
        },
      },
      {
        $group: {
          _id: "$userId",
          userId: { $first: "$userId" },
          xpEarned: { $sum: "$xpEarned" },
          stars: { $sum: "$stars" },
        },
      },
      {
        $lookup: {
          from: "user-level",
          let: { xp: "$xpEarned" },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    {
                      $lte: ["$xpRequired", "$$xp"],
                    },
                  ],
                },
              },
            },
            {
              $sort: {
                xpRequired: -1,
              },
            },
            {
              $limit: 1,
            },
          ],
          as: "level",
        },
      },
      {
        $project: {
          _id: 0,
          xp: "$xpEarned",
          stars: { $trunc: ["$stars", 1] },
          levelTitle: { $first: "$level.title" },
          level: { $first: "$level.level" },
          levelId: { $first: "$level._id" },
        },
      },
    ])
      .exec()
      .then((res) => (res.length ? res[0] : null))
      .catch((err) => {
        logger.error("Error in aggregating practice results:", err);
        return null;
      });

    if (!result) {
      return;
    }

    await UserModuleModel.updateOne(
      {
        _id: userId,
      },
      {
        $set: {
          level: result.level,
          levelId: result.levelId,
          levelTitle: result.levelTitle,
          xp: result.xp,
          stars: result.stars,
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
