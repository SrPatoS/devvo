import type { IQueue } from "./providers/rabbitmq/rabbitmq.provider.ts";
import { UserModuleRecalculateQueue } from "./queues/user-module-recalculate.queue.ts";

export enum QueueName {
  USER_MODULE_RECALCULATE = "user-module-recalculate",
}

export const queueList: IQueue[] = [new UserModuleRecalculateQueue()];
