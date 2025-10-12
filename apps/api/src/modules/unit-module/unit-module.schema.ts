import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const unitModuleSchema: SchemaDefinition = {
  title: { type: String, required: true },
  icon: { type: String, required: true },
  color: { type: [String], required: true },
  prerequisiteUnitId: { type: String, default: null },
};

export type UnitModule = {
  title: string;
  icon: string;
  color: string[];
  prerequisiteUnitId: string | null;
};

export const UnitModuleModel = applicationModel<UnitModule>(
  "unit",
  unitModuleSchema
);
