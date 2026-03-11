import { Hono } from "hono";
import { TransactionModuleController } from "./transaction-module.controller.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { TransactionCreateValidationSchema } from "./transaction-module.validation.ts";

export const transactionModuleRoute = new Hono();
const controller = new TransactionModuleController();

transactionModuleRoute.post(
  "/",
  validationMiddleware(TransactionCreateValidationSchema),
  controller.create.bind(controller)
);

transactionModuleRoute.get(
  "/history",
  controller.history.bind(controller)
);
