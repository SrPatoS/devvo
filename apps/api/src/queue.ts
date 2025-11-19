import type { IQueue } from "./providers/rabbitmq/rabbitmq.provider.ts";
import { UserCreateAchievementsQueue } from "./queues/user-create-achievements.queue.ts";
import { UserLeagueSetQueue } from "./queues/user-league-set.queue.ts";
import { UserRecalculateProgressionQueue } from "./queues/user-recalculate-progression.queue.ts";

export enum QueueName {
  USER_RECALCULATE_PROGRESSION = "user-recalculate-progression",
  USER_CREATE_ACHIEVEMENTS = "user-create-achievements",
  USER_SET_LEAGUE = "user-set-league",
}

export const queueList: IQueue[] = [
  new UserRecalculateProgressionQueue(),
  new UserCreateAchievementsQueue(),
  new UserLeagueSetQueue(),
];
