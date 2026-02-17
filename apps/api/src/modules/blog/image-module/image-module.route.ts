import { Hono } from "hono";
import { ImageModuleController } from "./image-module.controller.ts";

export const imageModuleRoute = new Hono();
const controller = new ImageModuleController();

imageModuleRoute.post("/upload", controller.getUploadUrl.bind(controller));
