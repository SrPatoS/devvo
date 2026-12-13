import { UserPushTokenUpdateUseCase } from "../modules/user-module/use-cases/user-push-token-update.usecase.ts";
import type { IQueue } from "../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../queue-name.enum.ts";

export class UserUpdatePushTokenQueue implements IQueue {
  name = QueueName.USER_UPDATE_PUSH_TOKEN;
  delayToNextProcessMs: number = 1000;
  batchSize: number = 5;
  retryOnFail: boolean = true;

  async consumer(date: Date, payload: any) {
    await new UserPushTokenUpdateUseCase().handle(
      payload.userId,
      payload.token
    );
  }
}
