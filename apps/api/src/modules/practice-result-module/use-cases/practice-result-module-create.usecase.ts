import type { ApiResponse } from "../../../application/api/application.api.ts";
import {
  type PracticeResultModule,
  PracticeResultModuleModel,
} from "../practice-result-module.schema.ts";

export class PracticeResultModuleCreateUseCase {
  async handle(
    data: PracticeResultModule,
    userId: string
  ): Promise<ApiResponse> {
    const correctList = data.answers.filter((item) => item.isCorrect);
    const wrongList = data.answers.filter((item) => !item.isCorrect);

    await PracticeResultModuleModel.create({
      ...data,
      userId: userId,
      correctAnswersCount: correctList.length,
      wrongAnswersCount: wrongList.length,
    });

    return {
      success: true,
      message: "Practice result created successfully",
    };
  }
}
