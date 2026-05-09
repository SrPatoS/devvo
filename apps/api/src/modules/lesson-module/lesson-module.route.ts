import { Hono } from "hono";
import { UnitModuleController } from "../unit-module/unit-module.controller.ts";

export const lessonModuleRoute = new Hono();
const controller = new UnitModuleController();

// Proxy: serves lesson data from the unified unit document
lessonModuleRoute.get("/by-unit/:id", controller.getLessonByUnit.bind(controller));
