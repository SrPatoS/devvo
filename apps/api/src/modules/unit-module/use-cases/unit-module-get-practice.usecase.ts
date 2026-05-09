import type { ApiResponse } from "../../../application/api/application.api.ts";
import { UnitModuleModel } from "../unit-module.schema.ts";

export class UnitModuleGetPracticeUseCase {
  async handle(unitId: string): Promise<ApiResponse> {
    const unit = await UnitModuleModel.findById(unitId).lean();
    if (!unit || !unit.practice) {
      return { success: false, message: "Practice not found" };
    }

    return {
      success: true,
      message: "Practice result by lesson fetched successfully",
      data: {
        _id: unit._id,
        title: unit.practice.title,
        questions: unit.practice.questions,
      },
    };
  }
}
