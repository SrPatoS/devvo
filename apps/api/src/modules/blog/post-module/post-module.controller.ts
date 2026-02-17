import type { Context } from "hono";
import { PostModuleModel } from "./post-module.schema.ts";
import { RabbitmqProvider } from "../../../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../../../queue.ts";

export class PostModuleController {
  async list(context: Context) {
    const query = context.req.query();
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;
    const skip = (page - 1) * limit;

    const filter: any = { status: "published" };

    if (query.category) {
      filter.category = query.category;
    }

    if (query.tag) {
      filter.tags = query.tag;
    }

    if (query.search) {
      filter.search = { $regex: query.search, $options: "i" };
    }

    const [data, total] = await Promise.all([
      PostModuleModel.find(filter)
        .sort({ publishedAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      PostModuleModel.countDocuments(filter),
    ]);

    return context.json({
      data,
      meta: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    });
  }

  async getBySlug(context: Context) {
    const slug = context.req.param("slug");

    const post = await PostModuleModel.findOne({
      slug,
      status: "published",
    }).lean();

    if (!post) {
      return context.json({ message: "Post not found" }, 404);
    }

    // Enfileira o incremento de visualizações
    RabbitmqProvider.addQueue(QueueName.BLOG_POST_INCREMENT_VIEWS, {
      postId: post._id,
    });

    return context.json(post);
  }
}
