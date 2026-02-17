
import { PostModuleModel, type PostModule } from "../../post-module/post-module.schema.ts";
import { PostModuleCache } from "../../post-module/post-module.cache.ts";

export class BlogPostUpdateUseCase {
  private readonly cache: PostModuleCache;

  constructor() {
    this.cache = new PostModuleCache();
  }

  async execute(id: string, data: Partial<PostModule>) {
    const post = await PostModuleModel.findById(id);
    if (!post) {
      throw new Error("Post não encontrado");
    }

    // Update fields
    Object.assign(post, data);

    // Recalculate search field
    post.search = [
      post.title,
      post.summary,
      post.category,
      post.slug,
      ...(post.tags || [])
    ].filter(Boolean).map(s => String(s).trim()).join(" ").toLowerCase();

    // Handle publishedAt if status changed to published
    if (data.status === "published" && !post.publishedAt) {
      post.publishedAt = new Date();
    }

    await post.save();

    // Invalidar cache do post específico
    await this.cache.delete(`slug:${post.slug}`);

    // Invalidar cache de listas (pattern matching não é ideal, mas funciona)
    // Em produção, considere usar Redis SCAN para deletar múltiplas chaves
    const listKeys = ["list:1:12:all:all:none", "list:1:10:all:all:none"];
    for (const key of listKeys) {
      try {
        await this.cache.delete(key);
      } catch (error) {
        // Ignora erros de chaves que não existem
      }
    }

    return post;
  }
}
