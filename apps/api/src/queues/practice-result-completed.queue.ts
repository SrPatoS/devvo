import { LeagueBucketAddXpUseCase } from "../modules/league-bucket-module/use-cases/league-bucket-add-xp.usecase.ts";
import { LeagueBucketJoinUseCase } from "../modules/league-bucket-module/use-cases/league-bucket-join.usecase.ts";
import { UserProgressionService } from "../modules/user-module/services/user-progression.service.ts";
import { RabbitmqProvider } from "../providers/rabbitmq/rabbitmq.provider.ts";
import type { IQueue } from "../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../queue-name.enum.ts";

export interface PracticeResultCompletedPayload {
  userId: string;
  practiceId: string;
  xpEarned: number;
  date: Date;
}

export class PracticeResultCompletedQueue implements IQueue {
  name = QueueName.PRACTICE_RESULT_COMPLETED;
  batchSize = 2;
  delayToNextProcessMs = 1000;

  async consumer(_date: Date, payload: PracticeResultCompletedPayload) {
    const { userId, practiceId, xpEarned, date } = payload;
    const progressionService = new UserProgressionService();

    try {
      await Promise.all([
        RabbitmqProvider.addQueue(QueueName.USER_RECALCULATE_PROGRESSION, userId),
        RabbitmqProvider.addQueue(QueueName.USER_CREATE_ACHIEVEMENTS, {
          practiceId,
          userId,
          date,
        }),
        new LeagueBucketJoinUseCase().handle(userId),
        new LeagueBucketAddXpUseCase().handle(userId, xpEarned),
        progressionService.checkAndUpgradeLevel(userId),
      ]);
    } catch (error) {
      console.error("Error processing practice completion in queue:", error);
      throw error;
    }
  }
}
