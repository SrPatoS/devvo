import { Hono } from "hono";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { BannerModuleController } from "./banner-module.controller.ts";
import { BannerCompleteValidationSchema } from "./banner-module.validation.ts";

export const bannerModuleRoute = new Hono();
const controller = new BannerModuleController();

bannerModuleRoute.get("/", controller.listActive.bind(controller));

bannerModuleRoute.post(
  "/complete",
  validationMiddleware(BannerCompleteValidationSchema),
  controller.complete.bind(controller)
);
