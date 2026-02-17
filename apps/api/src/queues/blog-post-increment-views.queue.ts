
import { QueueName } from "../queue.ts";
import type { IQueue } from "../providers/rabbitmq/rabbitmq.provider.ts";
import { PostModuleModel } from "../modules/blog/post-module/post-module.schema.ts";

export class BlogPostIncrementViewsQueue implements IQueue {
  name = QueueName.BLOG_POST_INCREMENT_VIEWS;
  delayToNextProcessMs = 0;
  batchSize = 10;
  retryOnFail = true;

  async consumer(date: Date, payload: { postId: string }) {
    await PostModuleModel.updateOne(
      { _id: payload.postId },
      { $inc: { views: 1 } }
    ).exec();
  }
}
