import { PostModuleModel } from "../post-module.schema.ts";
import { PostModuleCache } from "../post-module.cache.ts";
import { CacheTTL } from "../../../../providers/dragonflydb/dragonflydb.base.ts";

interface BlogStats {
  totalPosts: number;
  totalViews: number;
  avgReadingTime: number;
  publishedPosts: number;
}

export class BlogStatsUseCase {
  private readonly cache: PostModuleCache;

  constructor() {
    this.cache = new PostModuleCache();
  }

  async execute(): Promise<BlogStats> {
    const cacheKey = "blog:stats";

    // Try to get from cache first
    const cached = await this.cache.get<BlogStats>(cacheKey);
    if (cached) {
      return cached;
    }

    // Use MongoDB aggregation for performance
    const result = await PostModuleModel.aggregate([
      {
        $match: { status: "published" }
      },
      {
        $group: {
          _id: null,
          totalPosts: { $sum: 1 },
          totalViews: { $sum: "$views" },
          avgReadingTime: { $avg: "$readingTime" }
        }
      }
    ]);

    const stats: BlogStats = result[0] ? {
      totalPosts: result[0].totalPosts || 0,
      totalViews: result[0].totalViews || 0,
      avgReadingTime: Math.round(result[0].avgReadingTime || 5),
      publishedPosts: result[0].totalPosts || 0,
    } : {
      totalPosts: 0,
      totalViews: 0,
      avgReadingTime: 5,
      publishedPosts: 0,
    };

    // Cache for 5 minutes
    await this.cache.set(cacheKey, stats, CacheTTL.MEDIUM);

    return stats;
  }
}
