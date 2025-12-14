import { NotFoundError } from "../../../application/error/application.error.ts";
import { CacheTTL } from "../../../providers/dragonflydb/dragonflydb.base.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { UnitModuleCache } from "../unit-module.cache.ts";
import { UnitModuleModel } from "../unit-module.schema.ts";

export class UnitModuleReadUseCase {
  private readonly unitModuleCache: UnitModuleCache;

  constructor() {
    this.unitModuleCache = new UnitModuleCache();
  }

  async handle(userId: string, languageId?: string) {
    const cacheKey = languageId ? `${userId}:${languageId}` : userId;

    // Try to get from cache first
    const cachedData = await this.unitModuleCache.get(cacheKey);
    if (cachedData) {
      return cachedData;
    }

    // Fetch user to get preferences
    const user = await UserModuleModel.findById(userId).lean();
    if (!user) {
      throw new NotFoundError({ message: "Usuário não encontrado." });
    }

    const matchQuery: any = {
      isActive: true,
      difficultyLevel: user.difficultyLevel,
    };

    if (languageId) {
      matchQuery.languageId = languageId;
    } else {
      matchQuery.languageId = { $in: user.interestedLanguages };
    }

    const units = await UnitModuleModel.aggregate([
      {
        $match: matchQuery,
      },
      { $sort: { order: 1 } },
      {
        $lookup: {
          from: "practice-result",
          let: { unitId: "$_id", userId: userId },
          pipeline: [
            {
              $match: {
                $expr: {
                  $and: [
                    { $eq: ["$unitId", "$$unitId"] },
                    { $eq: ["$userId", "$$userId"] },
                  ],
                },
              },
            },
          ],
          as: "result",
        },
      },
      {
        $addFields: {
          completed: {
            $gt: [
              {
                $size: {
                  $filter: {
                    input: "$result",
                    as: "r",
                    cond: { $eq: ["$$r.isCompleted", true] },
                  },
                },
              },
              0,
            ],
          },
        },
      },
      {
        $project: {
          id: "$_id",
          title: 1,
          icon: 1,
          color: 1,
          order: 1,
          prerequisiteUnitId: 1,
          completed: 1,
          description: 1,
          difficultyLevel: 1,
          language: 1,
          languageId: 1,
          progress: { $ifNull: [{ $first: "$result.score" }, 0] },
        },
      },
    ]).exec();

    for (const unit of units) {
      if (!unit.prerequisiteUnitId) {
        unit.status = unit.completed ? "completed" : "available";
      } else {
        const prereq = units.find((u) => u.id === unit.prerequisiteUnitId);
        if (prereq?.completed) {
          unit.status = unit.completed ? "completed" : "available";
        } else {
          unit.status = "locked";
        }
      }
    }

    await this.unitModuleCache.set(cacheKey, units, CacheTTL.MEDIUM);

    return units;
  }
}
