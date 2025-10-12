import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const unitReportModuleSchema: SchemaDefinition = {
  name: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
};

export type UnitReportModule = {
  name: string;
  createdAt: Date;
};

export const UnitReportModuleModel = applicationModel<UnitReportModule>(
  "unit-report",
  unitReportModuleSchema
);
