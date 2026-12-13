import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const difficultyModuleSchema: SchemaDefinition = {
  id: { type: String, required: true, unique: true }, // Using string ID like "BEGINNER"
  title: { type: String, required: true },
  description: { type: String, required: true },
  icon: { type: String, required: true },
  color: { type: String, required: true },
  order: { type: Number, required: true },
};

export type DifficultyModule = {
  _id: string;
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  order: number;
};

export const DifficultyModuleModel = applicationModel<DifficultyModule>(
  "difficulty",
  difficultyModuleSchema
);
