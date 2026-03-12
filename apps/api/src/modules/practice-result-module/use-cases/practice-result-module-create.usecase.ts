import type { ApiResponse } from "../../../application/api/application.api.ts";
import { QueryHelper } from "../../../application/helper/query.helper.ts";
import { RabbitmqProvider } from "../../../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../../../queue-name.enum.ts";
import {
  type PracticeResultModule,
  PracticeResultModuleModel,
} from "../practice-result-module.schema.ts";

export class PracticeResultModuleCreateUseCase {
  constructor() {}

  async handle(
    data: PracticeResultModule,
    userId: string
  ): Promise<ApiResponse> {
    const correctList = data.answers.filter((item) => item.isCorrect);
    const wrongList = data.answers.filter((item) => !item.isCorrect);

    const scoreToComplete = 70;

    const exist = await PracticeResultModuleModel.findOne({
      userId: userId,
      practiceId: data.practiceId,
      unitId: data.unitId,
      lessonId: data.lessonId,
    }).lean();

    const alreadyCompleted = exist && exist.isCompleted;
    const currentScore = exist ? exist.score : 0;

    const isCompleted = alreadyCompleted ? true : data.score >= scoreToComplete;

    await PracticeResultModuleModel.updateOne(
      {
        userId: userId,
        practiceId: data.practiceId,
        unitId: data.unitId,
        lessonId: data.lessonId,
      },
      {
        $set: {
          ...data,
          correctAnswersCount: correctList.length,
          wrongAnswersCount: wrongList.length,
          isCompleted: isCompleted,
          score:
            alreadyCompleted && currentScore > data.score
              ? currentScore
              : data.score,
          stars:
            alreadyCompleted && currentScore > data.score
              ? exist!.stars
              : data.stars,
          xpEarned:
            alreadyCompleted && currentScore > data.score
              ? exist!.xpEarned
              : data.xpEarned,
          answers: alreadyCompleted ? exist!.answers : data.answers,
          attemptedAt: QueryHelper.toLocalDate(new Date()),
        },
      },
      { upsert: true }
    );

    if (isCompleted && !alreadyCompleted) {
      try {
        await RabbitmqProvider.addQueue(QueueName.PRACTICE_RESULT_COMPLETED, {
          userId,
          practiceId: data.practiceId,
          xpEarned: data.xpEarned,
          date: data.date,
        });
      } catch (error) {
        console.error("Error adding practice completion to queue:", error);
      }
    }

    return {
      success: true,
      message: "Practice result created successfully",
    };
  }
}
