import type { Context } from "hono";
import { NewsletterSubscribeUseCase } from "./use-cases/newsletter-subscribe.usecase.ts";

export class NewsletterModuleController {
  async subscribe(context: Context) {
    try {
      const { email } = await context.req.json();
      const useCase = new NewsletterSubscribeUseCase();
      const result = await useCase.execute({ email });

      return context.json({ success: true, ...result }, 201);
    } catch (error: any) {
      return context.json(
        { success: false, message: error.message },
        400
      );
    }
  }
}
