import type { IScheduled } from "../application/node-cron/node-cron.ts";
import { BlogPostAutoGenerateUseCase } from "../modules/blog/post-admin-module/use-cases/blog-post-auto-generate.usecase.ts";

export class BlogPostAutoGenerateScheduled implements IScheduled {
  // Roda uma vez por dia às 09:00 AM (gerando 3 tópicos para a fila)
  cron = "0 9 * * *";

  async consumer() {
    await new BlogPostAutoGenerateUseCase().execute();
  }
}
