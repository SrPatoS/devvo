import type { ApiResponse } from "../../../application/api/application.api.ts";
import { UnitModuleModel } from "../unit-module.schema.ts";

export class UnitModuleGetLessonUseCase {
  async handle(unitId: string): Promise<ApiResponse> {
    const unit = await UnitModuleModel.findById(unitId).lean();
    if (!unit) {
      return { success: false, message: "Unit not found" };
    }

    return {
      success: true,
      message: "Lesson module fetched successfully",
      data: {
        _id: unit._id,
        title: unit.lesson?.title || unit.title,
        unitId: unit._id,
        unitTitle: unit.title,
        practiceText: unit.lesson?.practiceText || "Vamos praticar!",
        practiceXP: unit.lesson?.practiceXP || 10,
        practiceExercises: unit.lesson?.practiceExercises || 3,
        practice: unit.practice
          ? {
              _id: unit._id,
              title: unit.practice.title,
              questions: unit.practice.questions,
            }
          : null,
      },
    };
  }
}
