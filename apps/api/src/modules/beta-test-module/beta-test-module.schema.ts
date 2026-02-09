import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const betaTestModuleSchema: SchemaDefinition = {
  email: { type: String, required: true },
};

export type BetaTestModule = {
  email: string;
};

export const BetaTestModuleModel = applicationModel<BetaTestModule>(
  "beta-test",
  betaTestModuleSchema
);
