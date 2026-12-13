import { Hono } from "hono";
import { PrivacyTermsController } from "./privacy-terms.controller.ts";

export const privacyTermsRoute = new Hono();
const controller = new PrivacyTermsController();

privacyTermsRoute.get(
  "/",
  controller.getTerms.bind(controller)
);
