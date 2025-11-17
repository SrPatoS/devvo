import type { ApiResponse } from "../../../application/api/application.api.ts";
import { QueryHelper } from "../../../application/helper/query.helper.ts";
import { RabbitmqProvider } from "../../../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../../../queue.ts";
import {
  type PracticeResultModule,
  PracticeResultModuleModel,
} from "../practice-result-module.schema.ts";

export class PracticeResultModuleCreateUseCase {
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
    }).exec();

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

    if (isCompleted) {
      await Promise.all([
        await RabbitmqProvider.addQueue(
          QueueName.USER_RECALCULATE_PROGRESSION,
          userId
        ),
        await RabbitmqProvider.addQueue(QueueName.USER_CREATE_ACHIEVEMENTS, {
          practiceId: data.practiceId,
          userId: userId,
          date: data.date,
        }),
      ]);
    }

    return {
      success: true,
      message: "Practice result created successfully",
    };
  }
}
