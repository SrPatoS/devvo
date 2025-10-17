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
    await PracticeResultModuleModel.create({
      ...data,
      userId: userId,
    });

    return {
      success: true,
      message: "Practice result created successfully",
    };
  }
}
