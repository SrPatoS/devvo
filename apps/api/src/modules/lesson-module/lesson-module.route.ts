import { Hono } from "hono";
import { LessonModuleController } from "./lesson-module.controller.ts";

export const lessonModuleRoute = new Hono();
const controller = new LessonModuleController();

lessonModuleRoute.get("/by-unit/:id", controller.getByUnit.bind(controller));
