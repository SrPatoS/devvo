import { Hono } from "hono";
import { PracticeModuleController } from "./practice-module.controller.ts";

export const practiceModuleRoute = new Hono();
const controller = new PracticeModuleController();

practiceModuleRoute.get("/by-lesson/:id", controller.byLesson.bind(controller));
