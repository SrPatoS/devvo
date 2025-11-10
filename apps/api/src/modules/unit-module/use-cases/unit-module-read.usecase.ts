import { UnitModuleModel } from "../unit-module.schema.ts";

export class UnitModuleReadUseCase {
  async handle(userId: string) {
    return await UnitModuleModel.aggregate([
      {
        $match: {
          isActive: true,
        },
      },
      {
        $sort: {
          order: 1,
        },
      },
      {
        $addFields: {
          progress: 10,
        },
      },
      {
        $project: {
          id: "$_id",
          title: true,
          icon: true,
          color: true,
          order: true,
          status: "available",
          progress: 1,
        },
      },
    ]).exec();
  }
}
