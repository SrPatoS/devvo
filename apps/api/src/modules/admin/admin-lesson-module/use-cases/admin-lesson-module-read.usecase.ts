import type { ApiResponse } from "../../../../application/api/application.api.ts";
import { LessonModuleModel, type LessonModule } from "../../../lesson-module/lesson-module.schema.ts";

export class AdminLessonModuleReadUseCase {
  async handle(unitId: string): Promise<ApiResponse<LessonModule[]>> {
    const lessons = await LessonModuleModel.find({ unitId }).lean();
    return {
      message: "Lições carregadas com sucesso!",
      success: true,
      data: lessons as unknown as LessonModule[],
    };
  }
}
