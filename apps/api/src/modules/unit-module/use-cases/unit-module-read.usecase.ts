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
        $lookup: {
          from: "lesson",
          localField: "_id",
          foreignField: "unitId",
          as: "lesson",
        },
      },
      {
        $addFields: {
          progress: 1,
          stars: 2,
          totalStars: 3,
          status: "available",
        },
      },
      {
        $project: {
          color: 1,
          title: 1,
          icon: 1,
          id: "$_id",
          progress: 1,
          stars: 1,
          totalStars: 1,
          status: 1,
          lesson: {
            $filter: {
              input: "$lesson",
              as: "l",
              cond: { $eq: ["$$l.isActive", true] },
            },
          },
        },
      },
      {
        $limit: 10,
      },
    ]).exec();
  }
}
