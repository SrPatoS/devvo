import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../../application/model/application.model.ts";

const newsletterModuleSchema: SchemaDefinition = {
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  subscribedAt: { type: Date, default: Date.now },
  active: { type: Boolean, default: true },
};

export type NewsletterModule = {
  email: string;
  subscribedAt: Date;
  active: boolean;
};

export const NewsletterModuleModel = applicationModel<NewsletterModule>(
  "newsletter-subscriber",
  newsletterModuleSchema
);
