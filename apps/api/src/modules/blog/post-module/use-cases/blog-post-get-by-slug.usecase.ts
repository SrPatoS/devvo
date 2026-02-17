import { CacheTTL } from "../../../../providers/dragonflydb/dragonflydb.base.ts";
import { RabbitmqProvider } from "../../../../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../../../../queue.ts";
import { PostModuleCache } from "../post-module.cache.ts";
import { PostModuleModel } from "../post-module.schema.ts";

export class BlogPostGetBySlugUseCase {
  private readonly cache: PostModuleCache;

  constructor() {
    this.cache = new PostModuleCache();
  }

  async execute(slug: string) {
    const cacheKey = `slug:${slug}`;
    const cachedPost = await this.cache.get<any>(cacheKey);

    if (cachedPost) {
      RabbitmqProvider.addQueue(QueueName.BLOG_POST_INCREMENT_VIEWS, {
        postId: cachedPost._id,
      });
      return cachedPost;
    }

    const post = await PostModuleModel.findOne({
      slug,
      status: "published",
    }).lean();

    if (!post) {
      return null;
    }

    await this.cache.set(cacheKey, post, CacheTTL.LONG);

    RabbitmqProvider.addQueue(QueueName.BLOG_POST_INCREMENT_VIEWS, {
      postId: post._id,
    });

    return post;
  }
}
