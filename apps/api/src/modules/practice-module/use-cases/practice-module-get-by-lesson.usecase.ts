import type { ApiResponse } from "../../../application/api/application.api.ts";
import { CacheTTL } from "../../../providers/dragonflydb/dragonflydb.base.ts";
import { PracticeModuleCache } from "../practice-module.cache.ts";
import { PracticeModuleModel } from "../practice-module.schema.ts";

export class PracticeModuleGetByLessonUseCase {
  private readonly practiceModuleCache: PracticeModuleCache;

  constructor() {
    this.practiceModuleCache = new PracticeModuleCache();
  }

  async handle(lessonId: string): Promise<ApiResponse> {
    const cacheKey = lessonId;

    // Try to get from cache first
    const cachedData = await this.practiceModuleCache.get(cacheKey);
    if (cachedData) {
      return {
        success: true,
        message: "Practice result by lesson fetched successfully",
        data: cachedData,
      };
    }

    // If not in cache, fetch from database
    const result = await PracticeModuleModel.aggregate([
      {
        $match: {
          lessonId: lessonId,
          isActive: true,
        },
      },
      {
        $project: {
          title: true,
          lessonId: lessonId,
          questions: true,
        },
      },
    ])
      .exec()
      .then((result) => (result.length ? result[0] : null));

    // Store in cache with LONG TTL (30 minutes) - practice questions rarely change
    if (result) {
      await this.practiceModuleCache.set(cacheKey, result, CacheTTL.LONG);
    }

    return {
      success: true,
      message: "Practice result by lesson fetched successfully",
      data: result,
    };
  }
}
