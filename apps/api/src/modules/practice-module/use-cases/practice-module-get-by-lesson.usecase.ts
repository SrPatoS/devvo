import type { ApiResponse } from "../../../application/api/application.api.ts";
import { PracticeModuleModel } from "../practice-module.schema.ts";

export class PracticeModuleGetByLessonUseCase {
  async handle(lessonId: string): Promise<ApiResponse> {
    const result = await PracticeModuleModel.aggregate([
      {
        $match: {
          lessonId: lessonId,
          isActive: true,
        },
      },
      {
        $project: {
          title: true,
          lessonId: lessonId,
          questions: true,
        },
      },
    ])
      .exec()
      .then((result) => (result.length ? result[0] : null));

    return {
      success: true,
      message: "Practice result by lesson fetched successfully",
      data: result,
    };
  }
}
