import { CreateUserValidationSchema } from "./user-module.validation.ts";
import { UserModuleController } from "./user-module.controller.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { Hono } from "hono";

const controller = new UserModuleController();

export const userModuleRoute = new Hono();

userModuleRoute.post(
  "/",
  validationMiddleware(CreateUserValidationSchema),
  controller.create.bind(controller)
);
