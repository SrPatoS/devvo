import { UserAchievementsModuleCreateUseCase } from "../modules/user-achievements-module/use-cases/user-achievements-module-create.usecase.ts";
import type { IQueue } from "../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../queue-name.enum.ts";

export class UserCreateAchievementsQueue implements IQueue {
  name = QueueName.USER_CREATE_ACHIEVEMENTS;
  batchSize = 3;
  delayToNextProcessMs = 2000;

  async consumer(
    date: Date,
    data: {
      practiceId: string;
      userId: string;
      date: Date;
    }
  ) {
    const userAchievementsModuleCreateUseCase =
      new UserAchievementsModuleCreateUseCase();
    await userAchievementsModuleCreateUseCase.handle(data);
  }
}
