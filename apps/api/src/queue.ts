import type { IQueue } from "./providers/rabbitmq/rabbitmq.provider.ts";
import { ErrorReportQueue } from "./queues/error-report.queue.ts";
import { UserAccountDeletionRequestQueue } from "./queues/user-account-deletion-request.queue.ts";
import { UserCreateAchievementsQueue } from "./queues/user-create-achievements.queue.ts";
import { UserLeagueSetQueue } from "./queues/user-league-set.queue.ts";
import { UserRecalculateProgressionQueue } from "./queues/user-recalculate-progression.queue.ts";
import { UserUpdatePushTokenQueue } from "./queues/user-update-push-token.queue.ts";
import { PracticeResultCompletedQueue } from "./queues/practice-result-completed.queue.ts";

export const queueList: IQueue[] = [
  new UserRecalculateProgressionQueue(),
  new UserCreateAchievementsQueue(),
  new UserLeagueSetQueue(),
  new UserAccountDeletionRequestQueue(),
  new ErrorReportQueue(),
  new UserUpdatePushTokenQueue(),
  new PracticeResultCompletedQueue(),
];
