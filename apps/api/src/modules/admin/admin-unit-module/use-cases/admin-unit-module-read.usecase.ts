import type { ApiResponse } from "../../../../application/api/application.api.ts";
import { UnitModuleModel } from "../../../unit-module/unit-module.schema.ts";

export class AdminUnitModuleReadUseCase {
  async handle(query: { page?: string; limit?: string; search?: string }): Promise<ApiResponse<{ units: any[], totalCount: number }>> {
    const page = parseInt(query.page || "1");
    const limit = parseInt(query.limit || "10");
    const skip = (page - 1) * limit;

    const matchQuery: any = {};
    if (query.search) {
      matchQuery.title = { $regex: query.search, $options: "i" };
    }

    const units = await UnitModuleModel.find(matchQuery)
      .sort({ order: 1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const totalCount = await UnitModuleModel.countDocuments(matchQuery);

    return {
      message: "Unidades listadas com sucesso!",
      success: true,
      data: {
        units,
        totalCount,
      },
    };
  }
}
