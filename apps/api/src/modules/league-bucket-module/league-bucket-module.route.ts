import { Hono } from "hono";
import { LeagueBucketModuleController } from "./league-bucket-module.controller.ts";

export const leagueBucketModuleRoute = new Hono();

const controller = new LeagueBucketModuleController();

leagueBucketModuleRoute.get(
  "/leaderboard",
  controller.getLeaderboard
);
