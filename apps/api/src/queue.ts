import type { IQueue } from "./providers/rabbitmq/rabbitmq.provider.ts";
import { ErrorReportQueue } from "./queues/error-report.queue.ts";
import { UserAccountDeletionRequestQueue } from "./queues/user-account-deletion-request.queue.ts";
import { UserCreateAchievementsQueue } from "./queues/user-create-achievements.queue.ts";
import { UserLeagueSetQueue } from "./queues/user-league-set.queue.ts";
import { UserRecalculateProgressionQueue } from "./queues/user-recalculate-progression.queue.ts";
import { UserUpdatePushTokenQueue } from "./queues/user-update-push-token.queue.ts";
import { BlogPostIncrementViewsQueue } from "./queues/blog-post-increment-views.queue.ts";
import { BlogPostAutoGenerateQueue } from "./queues/blog-post-auto-generate.queue.ts";

export enum QueueName {
  USER_RECALCULATE_PROGRESSION = "user-recalculate-progression",
  USER_CREATE_ACHIEVEMENTS = "user-create-achievements",
  USER_SET_LEAGUE = "user-set-league",
  USER_ACCOUNT_DELETION_REQUEST = "user-account-deletion-request",
  ERROR_REPORT = "error-report",
  USER_UPDATE_PUSH_TOKEN = "user-update-push-token",
  BLOG_POST_INCREMENT_VIEWS = "blog-post-increment-views",
  BLOG_POST_AUTO_GENERATE = "blog-post-auto-generate",
}

export const queueList: IQueue[] = [
  new UserRecalculateProgressionQueue(),
  new UserCreateAchievementsQueue(),
  new UserLeagueSetQueue(),
  new UserAccountDeletionRequestQueue(),
  new ErrorReportQueue(),
  new UserUpdatePushTokenQueue(),
  new BlogPostIncrementViewsQueue(),
  new BlogPostAutoGenerateQueue(),
];
