import { CacheTTL } from "../../../providers/dragonflydb/dragonflydb.base.ts";
import { UnitModuleCache } from "../unit-module.cache.ts";
import { UnitModuleModel } from "../unit-module.schema.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { NotFoundError } from "../../../application/error/application.error.ts";

export class UnitModuleReadUseCase {
  private readonly unitModuleCache: UnitModuleCache;

  constructor() {
    this.unitModuleCache = new UnitModuleCache();
  }

  async handle(userId: string) {
    const cacheKey = userId;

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

    // If not in cache, fetch from database with filtering
    const units = await UnitModuleModel.aggregate([
      {
        $match: {
          isActive: true,
          difficultyLevel: user.difficultyLevel,
          language: { $in: user.interestedLanguages },
        },
      },
      { $sort: { order: 1 } },
      {
        $lookup: {
          from: "practice-result",
          localField: "_id",
          foreignField: "unitId",
          as: "result",
          let: { userId },
          pipeline: [{ $match: { $expr: { $eq: ["$userId", "$$userId"] } } }],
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
          progress: { $ifNull: [{ $first: "$result.score" }, 0] },
        },
      },
    ]).exec();

    // Calculate status based on prerequisites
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

    const lastCompletedIndex = units
      .map((u) => u.status)
      .lastIndexOf("completed");

    let startIndex = lastCompletedIndex >= 0 ? lastCompletedIndex : 0;
    if (lastCompletedIndex === -1) {
      const firstAvailable = units.findIndex((u) => u.status === "available");
      startIndex = firstAvailable !== -1 ? firstAvailable : 0;
    }

    const nextIndex = startIndex + 1;
    const result = units.slice(startIndex, nextIndex + 5);

    // Store in cache with MEDIUM TTL (5 minutes)
    await this.unitModuleCache.set(cacheKey, result, CacheTTL.MEDIUM);

    return result;
  }
}
