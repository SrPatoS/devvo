import { UserModuleRecalculateLevelUseCase } from "../modules/user-module/use-cases/user-module-recalculate-level.usecase.ts";
import type { IQueue } from "../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../queue.ts";

export class UserModuleRecalculateQueue implements IQueue {
  name = QueueName.USER_MODULE_RECALCULATE;
  batchSize = 3;
  delayToNextProcessMs = 2000;

  async consumer(userId: string) {
    const useCase = new UserModuleRecalculateLevelUseCase();
    await useCase.handle(userId);
  }
}
