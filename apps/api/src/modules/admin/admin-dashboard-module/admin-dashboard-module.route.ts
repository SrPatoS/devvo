import { Hono } from "hono";
import { AdminDashboardModuleController } from "./admin-dashboard-module.controller.ts";

export const adminDashboardModuleRoute = new Hono();
const controller = new AdminDashboardModuleController();

adminDashboardModuleRoute.get(
  "/stats",
  controller.getStats.bind(controller)
);

