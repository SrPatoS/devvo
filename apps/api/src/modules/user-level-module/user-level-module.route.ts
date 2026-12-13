import { Hono } from "hono";
import { UserLevelModuleController } from "./user-level-module.controller.ts";

export const userLevelModuleRoute = new Hono();
const controller = new UserLevelModuleController();

userLevelModuleRoute.get("/level", controller.read.bind(controller));
