import type { IQueue } from "./providers/rabbitmq/rabbitmq.provider.ts";
import { UserCreateAchievementsQueue } from "./queues/user-create-achievements.queue.ts";
import { UserLeagueSetQueue } from "./queues/user-league-set.queue.ts";
import { UserRecalculateProgressionQueue } from "./queues/user-recalculate-progression.queue.ts";
import { UserAccountDeletionRequestQueue } from "./queues/user-account-deletion-request.queue.ts";
import { ErrorReportQueue } from "./queues/error-report.queue.ts";

export enum QueueName {
  USER_RECALCULATE_PROGRESSION = "user-recalculate-progression",
  USER_CREATE_ACHIEVEMENTS = "user-create-achievements",
  USER_SET_LEAGUE = "user-set-league",
  USER_ACCOUNT_DELETION_REQUEST = "user-account-deletion-request",
  ERROR_REPORT = "error-report",
}

export const queueList: IQueue[] = [
  new UserRecalculateProgressionQueue(),
  new UserCreateAchievementsQueue(),
  new UserLeagueSetQueue(),
  new UserAccountDeletionRequestQueue(),
  new ErrorReportQueue(),
];
