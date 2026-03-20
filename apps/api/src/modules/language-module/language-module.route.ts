import { Hono } from "hono";
import { LanguageModuleController } from "./language-module.controller.ts";

export const languageModuleRoute = new Hono();
const controller = new LanguageModuleController();

languageModuleRoute.get("/", controller.read.bind(controller));
