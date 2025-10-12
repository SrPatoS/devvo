import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const unitModuleSchema: SchemaDefinition = {
  name: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
};

export type UnitModule = {
  name: string;
  createdAt: Date;
};

export const UnitModuleModel = applicationModel<UnitModule>(
  "unit",
  unitModuleSchema
);
