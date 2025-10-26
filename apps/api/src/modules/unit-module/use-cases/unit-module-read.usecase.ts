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
          pipeline: [
            {
              $match: {
                isActive: true,
              },
            },
            {
              $lookup: {
                from: "practice",
                localField: "_id",
                foreignField: "lessonId",
                as: "practice", // Alterado de 'practiceList' para 'practice'
                pipeline: [
                  {
                    $match: {
                      isActive: true,
                    },
                  },
                  {
                    $project: {
                      title: 1,
                      questions: 1,
                    },
                  },
                ],
              },
            },
          ],
        },
      },
      {
        $addFields: {
          practice: { $first: "$practice" },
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
            $first: {
              $map: {
                input: "$lesson",
                as: "l",
                in: {
                  _id: "$$l._id",
                  title: "$$l.title",
                  content: "$$l.content",
                  tips: "$$l.tips",
                  codeExamples: "$$l.codeExamples",
                  practiceText: "$$l.practiceText",
                  practiceXP: "$$l.practiceXP",
                  practiceExercises: "$$l.practiceExercises",
                  practice: { $first: "$$l.practice" },
                  externalResources: { $ifNull: ["$$l.externalResources", []] },
                },
              },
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
