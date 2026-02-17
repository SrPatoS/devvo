import { Hono } from "hono";
import { ImageModuleController } from "./image-module.controller.ts";
import { adminAuthMiddleware } from "../../../application/middlewares/admin-auth.middleware.ts";

export const imageModuleRoute = new Hono();
const controller = new ImageModuleController();

imageModuleRoute.post(
  "/upload",
  adminAuthMiddleware,
  controller.getUploadUrl.bind(controller)
);
