import type { IQueue } from "./providers/rabbitmq/rabbitmq.provider.ts";
import { UserRecalculateProgressionQueue } from "./queues/user-recalculate-progression.queue.ts";

export enum QueueName {
  USER_MODULE_RECALCULATE = "user-module-recalculate",
}

export const queueList: IQueue[] = [new UserRecalculateProgressionQueue()];
