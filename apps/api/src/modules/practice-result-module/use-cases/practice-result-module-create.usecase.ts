import type { ApiResponse } from "../../../application/api/application.api.ts";
import { QueryHelper } from "../../../application/helper/query.helper.ts";
import { RabbitmqProvider } from "../../../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../../../queue.ts";
import { LeagueBucketAddXpUseCase } from "../../league-bucket-module/use-cases/league-bucket-add-xp.usecase.ts";
import { LeagueBucketJoinUseCase } from "../../league-bucket-module/use-cases/league-bucket-join.usecase.ts";
import { UnitModuleCache } from "../../unit-module/unit-module.cache.ts";
import { UnitModuleModel } from "../../unit-module/unit-module.schema.ts";
import { UserProgressionService } from "../../user-module/services/user-progression.service.ts";
import { UserModuleCache } from "../../user-module/user-module.cache.ts";
import {
  type PracticeResultModule,
  PracticeResultModuleModel,
} from "../practice-result-module.schema.ts";

export class PracticeResultModuleCreateUseCase {
  private readonly unitModuleCache: UnitModuleCache;
  private readonly userModuleCache: UserModuleCache;

  constructor() {
    this.unitModuleCache = new UnitModuleCache();
    this.userModuleCache = new UserModuleCache();
  }

  async handle(
    data: PracticeResultModule,
    userId: string
  ): Promise<ApiResponse> {
    const correctList = data.answers.filter((item) => item.isCorrect);
    const wrongList = data.answers.filter((item) => !item.isCorrect);
    const progressionService = new UserProgressionService();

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

    if (isCompleted) {
      if (!alreadyCompleted) {
        await Promise.all([
          RabbitmqProvider.addQueue(
            QueueName.USER_RECALCULATE_PROGRESSION,
            userId
          ),
          RabbitmqProvider.addQueue(QueueName.USER_CREATE_ACHIEVEMENTS, {
            practiceId: data.practiceId,
            userId: userId,
            date: data.date,
          }),
          new LeagueBucketJoinUseCase().handle(userId),
          new LeagueBucketAddXpUseCase().handle(userId, data.xpEarned),
          progressionService.checkAndUpgradeLevel(userId),
        ]);

        try {
        } catch (error) {
          console.error("Error checking progression:", error);
        }
      }

      // Invalidate caches to ensure fresh data on next request
      try {
        const promises: Promise<void | number>[] = [
          this.unitModuleCache.delete(userId), // Dashboard units cache
          this.userModuleCache.delete(`profile:${userId}`), // Profile cache
          this.userModuleCache.delete(`activity-stats:${userId}`), // Activity stats cache
        ];

        // Fetch unit to get languageId for specific cache invalidation
        const unit = await UnitModuleModel.findById(data.unitId)
          .select("languageId")
          .lean();
        if (unit && unit.languageId) {
          promises.push(
            this.unitModuleCache.delete(`${userId}:${unit.languageId}`)
          );
        }

        await Promise.all(promises);
      } catch (error) {
        console.error("Error invalidating cache:", error);
      }
    }

    return {
      success: true,
      message: "Practice result created successfully",
    };
  }
}
