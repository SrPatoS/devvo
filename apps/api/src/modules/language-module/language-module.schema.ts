import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const languageModuleSchema: SchemaDefinition = {
  name: { type: String, required: true },
  color: { type: String, required: true },
  icon: { type: String, required: true },
  difficultyLevels: [{ type: String, required: true }],
};

export type LanguageModule = {
  _id: string;
  name: string;
  color: string;
  icon: string;
  difficultyLevels: string[];
};

export const LanguageModuleModel = applicationModel<LanguageModule>(
  "language",
  languageModuleSchema
);
