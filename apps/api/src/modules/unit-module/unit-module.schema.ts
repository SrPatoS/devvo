import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const unitModuleSchema: SchemaDefinition = {
  title: { type: String, required: true },
  icon: { type: String, required: true },
  color: { type: String, required: true },
  prerequisiteUnitId: { type: String, default: null },
  description: { type: String, default: "" },
  order: { type: Number, required: true },
  difficultyLevel: {
    type: String,
    enum: ["BEGINNER", "INTERMEDIATE", "ADVANCED"],
    required: true,
  },
  language: { type: String, required: true },
  languageId: { type: String, required: true },
  checked: { type: Boolean, default: false },
};

export type UnitModule = {
  _id: string;
  title: string;
  icon: string;
  color: string;
  prerequisiteUnitId: string | null;
  description: string;
  order: number;
  difficultyLevel: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  language: string;
  languageId: string;
  checked?: boolean;
};

export type UnitStatus = "locked" | "available" | "in-progress" | "completed";

export const UnitModuleModel = applicationModel<UnitModule>(
  "unit",
  unitModuleSchema
);
