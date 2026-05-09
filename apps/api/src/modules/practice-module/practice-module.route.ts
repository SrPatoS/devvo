import { Hono } from "hono";
import { UnitModuleController } from "../unit-module/unit-module.controller.ts";

export const practiceModuleRoute = new Hono();
const controller = new UnitModuleController();

// Proxy: serves practice data from the unified unit document
practiceModuleRoute.get("/by-lesson/:id", controller.getPracticeByUnit.bind(controller));
