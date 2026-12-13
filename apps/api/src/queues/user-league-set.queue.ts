import { UserLeagueResetModuleSetUseCase } from "../modules/user-league-reset-module/use-cases/user-league-reset-module-set.usecase.ts";
import type { IQueue } from "../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../queue-name.enum.ts";

export class UserLeagueSetQueue implements IQueue {
  name = QueueName.USER_SET_LEAGUE;
  delayToNextProcessMs: number = 1000;
  batchSize: number = 5;

  async consumer(date: Date, userId: string): Promise<void> {
    await new UserLeagueResetModuleSetUseCase().handle(userId);
  }
}
