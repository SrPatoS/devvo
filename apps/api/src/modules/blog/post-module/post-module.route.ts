import { Hono } from "hono";
import { PostModuleController } from "./post-module.controller.ts";

export const postModuleRoute = new Hono();
const controller = new PostModuleController();

postModuleRoute.get("/", controller.list.bind(controller));
postModuleRoute.get("/stats", controller.stats.bind(controller));
postModuleRoute.get("/:slug", controller.getBySlug.bind(controller));
