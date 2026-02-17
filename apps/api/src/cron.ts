import type { IScheduled } from "./application/node-cron/node-cron.ts";
import { UserLeagueScheduled } from "./scheduled/user-league.scheduled.ts";

import { UserDeletionCleanupScheduled } from "./scheduled/user-deletion-cleanup.scheduled.ts";
import { LeagueSeasonScheduled } from "./scheduled/league-season.scheduled.ts";

import { BlogPostAutoGenerateScheduled } from "./scheduled/blog-post-auto-generate.scheduled.ts";

export const cronList: IScheduled[] = [
  new UserLeagueScheduled(),
  new UserDeletionCleanupScheduled(),
  new LeagueSeasonScheduled(),
  new BlogPostAutoGenerateScheduled(),
];
