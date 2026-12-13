import { Hono } from "hono";
import { UnitModuleController } from "./unit-module.controller.ts";

export const unitModuleRoute = new Hono();
const controller = new UnitModuleController();

unitModuleRoute.get("/", controller.read.bind(controller));
