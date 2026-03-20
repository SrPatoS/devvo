import type { ApiResponse } from "../../../../application/api/application.api.ts";
import { LessonModuleModel, type LessonModule } from "../../../lesson-module/lesson-module.schema.ts";
import { PracticeModuleModel } from "../../../practice-module/practice-module.schema.ts";
import { NotFoundError } from "../../../../application/error/application.error.ts";

export class AdminLessonModuleDeleteUseCase {
  async handle(id: string): Promise<ApiResponse<LessonModule>> {
    const lesson = await LessonModuleModel.findById(id);
    if (!lesson) throw new NotFoundError({ message: "Lição não encontrada." });

    // Cascade: remove practices associated with this lesson
    await PracticeModuleModel.deleteMany({ lessonId: id });

    await lesson.deleteOne();

    return {
      message: "Lição e seus exercícios excluídos com sucesso!",
      success: true,
      data: lesson.toObject(),
    };
  }
}
