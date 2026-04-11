import type { ApiResponse } from "../../../application/api/application.api.ts";
import { QueryHelper } from "../../../application/helper/query.helper.ts";
import { RabbitmqProvider } from "../../../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../../../queue-name.enum.ts";
import {
  type PracticeResultModule,
  PracticeResultModuleModel,
} from "../practice-result-module.schema.ts";
import { CreateTransactionUseCase } from "../../transaction-module/use-cases/create-transaction.usecase.ts";
import { TransactionModuleModel, TransactionType } from "../../transaction-module/transaction-module.schema.ts";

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

    if (data.score > 0) {
      try {
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);

        const todayTransactions = await TransactionModuleModel.find({
          userId,
          type: TransactionType.EARNED,
          reason: "Practice Completed",
          createdAt: { $gte: startOfDay },
        }).lean();

        const earnedToday = todayTransactions.reduce((acc, t) => acc + (t.amount || 0), 0);
        
        if (earnedToday < 20) {
          const potentialCoins = Math.max(1, Math.round((data.score / 100) * 10));
          const coinsToAward = Math.min(potentialCoins, 20 - earnedToday);

          if (coinsToAward > 0) {
            const transactionUseCase = new CreateTransactionUseCase();
            await transactionUseCase.handle(userId, {
              type: TransactionType.EARNED,
              amount: coinsToAward,
              reason: "Practice Completed",
              metadata: { practiceId: data.practiceId, score: data.score },
            });
          }
        }
      } catch (error) {
        console.error("Error awarding daily coins for practice:", error);
      }
    }

    return {
      success: true,
      message: "Practice result created successfully",
    };
  }
}
