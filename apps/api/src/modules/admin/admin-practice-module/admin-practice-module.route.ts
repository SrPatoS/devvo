import { Hono } from "hono";
import { AdminPracticeModuleController } from "./admin-practice-module.controller.ts";
import { validationMiddleware } from "../../../application/middlewares/validation.middleware.ts";
import { AdminPracticeCreateValidationSchema, AdminPracticeUpdateValidationSchema } from "./admin-practice-module.validation.ts";

export const adminPracticeModuleRoute = new Hono();
const controller = new AdminPracticeModuleController();

// GET /admin/practice/by-lesson/:lessonId
adminPracticeModuleRoute.get("/by-lesson/:lessonId", controller.read.bind(controller));

adminPracticeModuleRoute.post(
  "/",
  validationMiddleware(AdminPracticeCreateValidationSchema),
  controller.create.bind(controller)
);

adminPracticeModuleRoute.put(
  "/:id",
  validationMiddleware(AdminPracticeUpdateValidationSchema),
  controller.update.bind(controller)
);

adminPracticeModuleRoute.delete("/:id", controller.delete.bind(controller));
