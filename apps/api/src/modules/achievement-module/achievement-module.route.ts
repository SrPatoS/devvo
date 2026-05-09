import { Hono } from "hono";
import { AchievementModuleController } from "./achievement-module.controller.ts";

export const achievementModuleRoute = new Hono();
const controller = new AchievementModuleController();

achievementModuleRoute.get("/", controller.read.bind(controller));
