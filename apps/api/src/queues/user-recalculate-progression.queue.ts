import { UserModuleRecalculateLevelUseCase } from "../modules/user-module/use-cases/user-module-recalculate-level.usecase.ts";
import { UserProgressionModuleCreateUseCase } from "../modules/user-progression-module/use-cases/user-progression-module-create.usecase.ts";
import type { IQueue } from "../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../queue-name.enum.ts";

export class UserRecalculateProgressionQueue implements IQueue {
  name = QueueName.USER_RECALCULATE_PROGRESSION;
  batchSize = 3;
  delayToNextProcessMs = 2000;

  async consumer(date: Date, userId: string) {
    const userModuleRecalculateLevelUseCase =
      new UserModuleRecalculateLevelUseCase();
    const userProgressionModuleCreateUseCase =
      new UserProgressionModuleCreateUseCase();
    await userModuleRecalculateLevelUseCase.handle(userId);
    await userProgressionModuleCreateUseCase.handle(date, userId);
  }
}
