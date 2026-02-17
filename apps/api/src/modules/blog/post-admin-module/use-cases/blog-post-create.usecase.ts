import { generateSlug } from "../../../../application/helper/slug.helper.ts";
import {
  PostModuleModel,
  type PostModule,
} from "../../post-module/post-module.schema.ts";

export class BlogPostCreateUseCase {
  async execute(data: Partial<PostModule>) {
    const slug = data.slug || generateSlug(data.title || "");

    const existing = await PostModuleModel.findOne({ slug });
    if (existing) {
      throw new Error(`Slug "${slug}" já está em uso.`);
    }

    const post = new PostModuleModel({
      ...data,
      slug,
      search: [
        data.title,
        data.summary,
        data.category,
        slug,
        ...(data.tags || [])
      ].filter(Boolean).map(s => String(s).trim()).join(" ").toLowerCase(),
      publishedAt: data.status === "published" ? new Date() : undefined,
    });

    await post.save();
    return post;
  }
}
