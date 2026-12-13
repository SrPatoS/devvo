import { Hono } from "hono";
import { ReferenceModuleController } from "./reference-module.controller.ts";

export const referenceModuleRoute = new Hono();
const controller = new ReferenceModuleController();

referenceModuleRoute.get("/", (c) => controller.getReferences(c));
