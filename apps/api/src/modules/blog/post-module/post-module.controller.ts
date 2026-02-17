import type { Context } from "hono";
import { BlogPostGetBySlugUseCase } from "./use-cases/blog-post-get-by-slug.usecase.ts";
import { BlogPostListUseCase } from "./use-cases/blog-post-list.usecase.ts";
import { BlogStatsUseCase } from "./use-cases/blog-stats.usecase.ts";

export class PostModuleController {
  async list(context: Context) {
    const useCase = new BlogPostListUseCase();
    const query = context.req.query();

    const result = await useCase.execute({
      page: Number(query.page) || undefined,
      limit: Number(query.limit) || undefined,
      category: query.category,
      tag: query.tag,
      search: query.search,
    });

    return context.json(result);
  }

  async getBySlug(context: Context) {
    const useCase = new BlogPostGetBySlugUseCase();
    const slug = context.req.param("slug");

    const post = await useCase.execute(slug);

    if (!post) {
      return context.json({ message: "Post not found" }, 404);
    }

    return context.json(post);
  }

  async stats(context: Context) {
    const useCase = new BlogStatsUseCase();
    const stats = await useCase.execute();
    return context.json(stats);
  }
}
