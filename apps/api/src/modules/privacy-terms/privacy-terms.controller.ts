import type { Context } from "hono";
import { PrivacyTermsGetUseCase } from "./use-cases/privacy-terms-get.usecase.ts";

export class PrivacyTermsController {
  async getTerms(context: Context) {
    const useCase = new PrivacyTermsGetUseCase();
    const result = await useCase.handle();
    return context.json({ success: true, data: result });
  }
}
