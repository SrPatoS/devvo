import { Hono } from "hono";
import { StoreModuleController } from "./store-module.controller.ts";
import { validationMiddleware } from "../../application/middlewares/validation.middleware.ts";
import { StoreItemPurchaseValidationSchema } from "./store-module.validation.ts";

export const storeModuleRoute = new Hono();
const controller = new StoreModuleController();

storeModuleRoute.get("/items", controller.listItems.bind(controller));
storeModuleRoute.get("/inventory", controller.getInventory.bind(controller));

storeModuleRoute.post(
  "/purchase",
  validationMiddleware(StoreItemPurchaseValidationSchema),
  controller.purchase.bind(controller)
);

storeModuleRoute.post("/set-theme", controller.setTheme.bind(controller));
