import type { ApiResponse } from "../../../../application/api/application.api.ts";
import { LessonModuleModel, type LessonModule } from "../../../lesson-module/lesson-module.schema.ts";
import { NotFoundError } from "../../../../application/error/application.error.ts";
import type { AdminLessonUpdatePayload } from "../admin-lesson-module.validation.ts";

export class AdminLessonModuleUpdateUseCase {
  async handle(id: string, data: AdminLessonUpdatePayload): Promise<ApiResponse<LessonModule>> {
    const lesson = await LessonModuleModel.findByIdAndUpdate(id, data, { new: true });
    if (!lesson) throw new NotFoundError({ message: "Lição não encontrada." });
    return {
      message: "Lição atualizada com sucesso!",
      success: true,
      data: lesson.toObject(),
    };
  }
}
