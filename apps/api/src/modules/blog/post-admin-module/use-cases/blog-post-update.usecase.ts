
import { PostModuleModel, type PostModule } from "../../post-module/post-module.schema.ts";

export class BlogPostUpdateUseCase {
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
    return post;
  }
}
