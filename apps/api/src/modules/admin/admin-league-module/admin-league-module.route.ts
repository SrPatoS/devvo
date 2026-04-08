import { Hono } from "hono";
import { AdminLeagueModuleController } from "./admin-league-module.controller.ts";

export const adminLeagueModuleRoute = new Hono();
const controller = new AdminLeagueModuleController();

adminLeagueModuleRoute.get("/leagues", (c) => controller.listLeagues(c));
adminLeagueModuleRoute.get("/active-season", (c) => controller.getActiveSeason(c));
adminLeagueModuleRoute.get("/buckets/:seasonId", (c) => controller.listBuckets(c));
