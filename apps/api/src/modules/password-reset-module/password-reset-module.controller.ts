import type { Context } from "hono";
import { PasswordResetModuleSendCodeUseCase } from "./use-cases/password-reset-module-send-code.usecase.ts";

export class PasswordResetModuleController {
  async sendCode(context: Context) {
    const body = await context.req.json();
    const useCase = new PasswordResetModuleSendCodeUseCase();
    const result = await useCase.handle(body);
    return context.json(result);
  }
}
