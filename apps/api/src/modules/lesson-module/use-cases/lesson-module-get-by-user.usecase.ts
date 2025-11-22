import type { ApiResponse } from "../../../application/api/application.api.ts";
import { CacheTTL } from "../../../providers/dragonflydb/dragonflydb.base.ts";
import { LessonModuleCache } from "../lesson-module.cache.ts";
import { LessonModuleModel } from "../lesson-module.schema.ts";

export class LessonModuleGetByUserUseCase {
  private readonly lessonModuleCache: LessonModuleCache;

  constructor() {
    this.lessonModuleCache = new LessonModuleCache();
  }

  async handle(unitId: string, userId: string): Promise<ApiResponse> {
    const cacheKey = `${unitId}:${userId}`;
    
    // Try to get from cache first
    const cachedData = await this.lessonModuleCache.get(cacheKey);
    if (cachedData) {
      return {
        success: true,
        message: "Lesson module fetched successfully",
        data: cachedData,
      };
    }

    // If not in cache, fetch from database
    const result = await LessonModuleModel.aggregate([
      {
        $match: {
          unitId: unitId,
          isActive: true,
        },
      },
    ])
      .exec()
      .then((result) => (result.length ? result[0] : null));

    // Store in cache with LONG TTL (30 minutes) - lesson data rarely changes
    if (result) {
      await this.lessonModuleCache.set(cacheKey, result, CacheTTL.LONG);
    }

    return {
      success: true,
      message: "Lesson module fetched successfully",
      data: result,
    };
  }
}
