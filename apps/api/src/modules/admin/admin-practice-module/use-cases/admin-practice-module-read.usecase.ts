import type { ApiResponse } from "../../../../application/api/application.api.ts";
import { PracticeModuleModel, type PracticeModule } from "../../../practice-module/practice-module.schema.ts";

export class AdminPracticeModuleReadUseCase {
  async handle(lessonId: string): Promise<ApiResponse<PracticeModule[]>> {
    const practices = await PracticeModuleModel.find({ lessonId }).lean();
    return {
      message: "Práticas carregadas com sucesso!",
      success: true,
      data: practices as unknown as PracticeModule[],
    };
  }
}
