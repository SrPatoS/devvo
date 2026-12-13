import type { ApiResponse } from "../../../application/api/application.api.ts";
import { PracticeResultModuleModel } from "../../practice-result-module/practice-result-module.schema.ts";
import { UnitModuleModel } from "../../unit-module/unit-module.schema.ts";

export class UserUnitHistoryUseCase {
  async handle(
    userId: string,
    page: number = 1,
    limit: number = 10
  ): Promise<ApiResponse> {
    const skip = (page - 1) * limit;

    // 1. Find all completed practice results for the user
    // We aggregate to find unique unitIds where the user has completed practices
    const completedUnitsAggregation = await PracticeResultModuleModel.aggregate([
      {
        $match: {
          userId: userId,
          isCompleted: true,
        },
      },
      {
        $group: {
          _id: "$unitId",
          lastCompletedAt: { $max: "$updatedAt" }, // Keep track of when they last worked on it
        },
      },
      {
        $sort: { lastCompletedAt: -1 }, // Sort by most recently active
      },
      {
        $facet: {
          metadata: [{ $count: "total" }],
          data: [{ $skip: skip }, { $limit: limit }],
        },
      },
    ]);

    const result = completedUnitsAggregation[0];
    const total = result.metadata[0] ? result.metadata[0].total : 0;
    const unitIds = result.data.map((item: any) => item._id);

    // 2. Fetch Unit details
    const units = await UnitModuleModel.find({
      _id: { $in: unitIds },
    }).lean();

    // 3. Map units back to the sorted order
    const history = result.data.map((item: any) => {
      const unit = units.find((u: any) => u._id === item._id);
      return {
        ...unit,
        completedAt: item.lastCompletedAt,
      };
    }).filter((item: any) => item.title); // Filter out any units that might have been deleted

    return {
      success: true,
      data: {
        data: history,
        meta: {
          total,
          page,
          limit,
          totalPages: Math.ceil(total / limit),
        },
      },
    };
  }
}
