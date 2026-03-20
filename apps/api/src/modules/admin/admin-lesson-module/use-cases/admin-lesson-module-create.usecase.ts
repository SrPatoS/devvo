import type { ApiResponse } from "../../../../application/api/application.api.ts";
import { LessonModuleModel, type LessonModule } from "../../../lesson-module/lesson-module.schema.ts";
import type { AdminLessonCreatePayload } from "../admin-lesson-module.validation.ts";

export class AdminLessonModuleCreateUseCase {
  async handle(data: AdminLessonCreatePayload): Promise<ApiResponse<LessonModule>> {
    const lesson = await LessonModuleModel.create(data);
    return {
      message: "Lição criada com sucesso!",
      success: true,
      data: lesson.toObject(),
    };
  }
}
