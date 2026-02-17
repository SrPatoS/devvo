import { Hono } from "hono";
import { NewsletterModuleController } from "./newsletter-module.controller.ts";
import { validationMiddleware } from "../../../application/middlewares/validation.middleware.ts";
import { NewsletterSubscribeValidationSchema } from "./newsletter-module.validation.ts";

export const newsletterModuleRoute = new Hono();
const controller = new NewsletterModuleController();

newsletterModuleRoute.post(
  "/subscribe",
  validationMiddleware(NewsletterSubscribeValidationSchema),
  controller.subscribe.bind(controller)
);
