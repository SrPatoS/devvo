import {
  CreateUserValidationSchema,
  UpdateUserValidationSchema,
} from "./user-module.validation.ts";
import { UserModuleController } from "./user-module.controller.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { Hono } from "hono";
import { authMiddleware } from "../../application/middlewares/auth.middleware.ts";

const controller = new UserModuleController();

export const userModuleRoute = new Hono();

userModuleRoute.post(
  "/",
  validationMiddleware(CreateUserValidationSchema),
  controller.create.bind(controller)
);

userModuleRoute.put(
  "/:id",
  authMiddleware,
  validationMiddleware(UpdateUserValidationSchema),
  controller.update.bind(controller)
);

userModuleRoute.get(
  "/profile",
  authMiddleware,
  controller.getProfile.bind(controller)
);

userModuleRoute.put(
  "/profile",
  authMiddleware,
  controller.updateProfile.bind(controller)
);

userModuleRoute.get(
  "/activity-stats",
  authMiddleware,
  controller.getActivityStats.bind(controller)
);
