import type { Context } from "hono";

import { SandboxExecuteUseCase } from "./use-cases/sandbox-execute.usecase.ts";

import { SandboxListChallengesUseCase } from "./use-cases/sandbox-list-challenges.usecase.ts";
import { SandboxSubmitUseCase } from "./use-cases/sandbox-submit.usecase.ts";

export class SandboxModuleController {
  async run(context: Context) {
    const body = await context.req.json();
    const useCase = new SandboxExecuteUseCase();
    const result = await useCase.execute({
      language: body.language,
      code: body.code,
    });
    return context.json(result);
  }

  async submit(context: Context) {
    const userId = context.get("userId") as string;
    const body = await context.req.json();
    const useCase = new SandboxSubmitUseCase();
    const result = await useCase.execute({
      userId,
      challengeId: body.challengeId,
      code: body.code,
      language: body.language,
    });
    return context.json(result);
  }

  async listChallenges(context: Context) {
    const language = context.req.query("language");
    const userId = context.get("userId") as string;
    const useCase = new SandboxListChallengesUseCase();
    const result = await useCase.execute({ language, userId });
    return context.json(result);
  }
}
