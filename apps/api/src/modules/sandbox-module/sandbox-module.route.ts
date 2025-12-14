import { Hono } from "hono";
import { SandboxModuleController } from "./sandbox-module.controller.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { SandboxRunValidationSchema } from "./sandbox-module.validation.ts";

export const sandboxModuleRoute = new Hono();
const controller = new SandboxModuleController();

sandboxModuleRoute.post(
  "/run",
  validationMiddleware(SandboxRunValidationSchema),
  controller.run.bind(controller)
);

sandboxModuleRoute.get(
  "/challenges",
  controller.listChallenges.bind(controller)
);
