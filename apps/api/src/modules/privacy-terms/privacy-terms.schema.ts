import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const privacyTermsSchema: SchemaDefinition = {
  version: { type: String, required: true, unique: true },
  content: { type: String, required: true },
  effectiveDate: { type: Date, required: true },
  isActive: { type: Boolean, default: true },
};

export type PrivacyTerms = {
  version: string;
  content: string;
  effectiveDate: Date;
  isActive: boolean;
};

export const PrivacyTermsModel = applicationModel<PrivacyTerms>(
  "privacy-terms",
  privacyTermsSchema
);
