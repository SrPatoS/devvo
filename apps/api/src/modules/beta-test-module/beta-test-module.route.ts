import { Hono } from "hono";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { BetaTestModuleController } from "./beta-test-module.controller.ts";
import { BetaTestValidationSchema } from "./beta-test-module.validation.ts";

export const betaTestModuleRoute = new Hono();
const controller = new BetaTestModuleController();

betaTestModuleRoute.post(
  "/public-create",
  validationMiddleware(BetaTestValidationSchema),
  controller.create.bind(controller)
);
