import { Hono } from "hono";
import { AdminUnitModuleController } from "./admin-unit-module.controller.ts";
import { validationMiddleware } from "../../../application/middlewares/validation.middleware.ts";
import { AdminUnitCreateValidationSchema, AdminUnitUpdateValidationSchema } from "./admin-unit-module.validation.ts";

export const adminUnitModuleRoute = new Hono();
const controller = new AdminUnitModuleController();

adminUnitModuleRoute.get("/", controller.read.bind(controller));

adminUnitModuleRoute.post("/generate-ai", controller.generateAI.bind(controller));
adminUnitModuleRoute.post("/:id/validate-ai", controller.validateAI.bind(controller));
adminUnitModuleRoute.post("/:id/fix-ai", controller.fixAI.bind(controller));

adminUnitModuleRoute.post(
  "/",
  validationMiddleware(AdminUnitCreateValidationSchema),
  controller.create.bind(controller)
);

adminUnitModuleRoute.put(
  "/:id",
  validationMiddleware(AdminUnitUpdateValidationSchema),
  controller.update.bind(controller)
);

adminUnitModuleRoute.delete("/:id", controller.delete.bind(controller));
