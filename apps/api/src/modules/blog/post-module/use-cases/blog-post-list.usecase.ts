import { CacheTTL } from "../../../../providers/dragonflydb/dragonflydb.base.ts";
import { PostModuleCache } from "../post-module.cache.ts";
import { PostModuleModel } from "../post-module.schema.ts";

interface ListPostsParams {
  page?: number;
  limit?: number;
  category?: string;
  tag?: string;
  search?: string;
}

export class BlogPostListUseCase {
  private readonly cache: PostModuleCache;

  constructor() {
    this.cache = new PostModuleCache();
  }

  async execute(params: ListPostsParams) {
    const page = params.page || 1;
    const limit = params.limit || 10;
    const skip = (page - 1) * limit;

    const normalizedSearch = params.search?.trim().toLowerCase() || "none";
    const cacheKey = `list:${page}:${limit}:${params.category || "all"}:${params.tag || "all"}:${normalizedSearch}`;

    // Tentar buscar do cache
    const cachedData = await this.cache.get<any>(cacheKey);
    if (cachedData) {
      return cachedData;
    }

    const filter: any = { status: "published" };

    if (params.category) {
      filter.category = params.category;
    }

    if (params.tag) {
      filter.tags = params.tag;
    }

    if (params.search) {
      const searchRegex = { $regex: params.search.trim(), $options: "i" };
      filter.$or = [
        { title: searchRegex },
        { summary: searchRegex },
        { content: searchRegex },
        { search: searchRegex },
        { category: searchRegex },
      ];
    }

    const [data, total] = await Promise.all([
      PostModuleModel.find(filter)
        .sort({ publishedAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      PostModuleModel.countDocuments(filter),
    ]);

    const response = {
      data,
      meta: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    };

    // Salvar no cache por 5 minutos
    await this.cache.set(cacheKey, response, CacheTTL.MEDIUM);

    return response;
  }
}
