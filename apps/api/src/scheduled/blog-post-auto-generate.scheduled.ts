import type { IScheduled } from "../application/node-cron/node-cron.ts";
import { BlogPostAutoGenerateUseCase } from "../modules/blog/post-admin-module/use-cases/blog-post-auto-generate.usecase.ts";

export class BlogPostAutoGenerateScheduled implements IScheduled {
  cron = "0 9,15 * * *";

  async consumer() {
    await new BlogPostAutoGenerateUseCase().execute();
  }
}
