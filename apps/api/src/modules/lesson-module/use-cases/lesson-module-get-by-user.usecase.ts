import type { ApiResponse } from "../../../application/api/application.api.ts";
import { LessonModuleModel } from "../lesson-module.schema.ts";

export class LessonModuleGetByUserUseCase {
  async handle(unitId: string, userId: string): Promise<ApiResponse> {
    const result = await LessonModuleModel.aggregate([
      {
        $match: {
          unitId: unitId,
          isActive: true,
        },
      },
    ])
      .exec()
      .then((result) => (result.length ? result[0] : null));

    return {
      success: true,
      message: "Lesson module fetched successfully",
      data: result,
    };
  }
}
