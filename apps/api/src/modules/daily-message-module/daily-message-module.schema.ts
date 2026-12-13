import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const dailyMessageModuleSchema: SchemaDefinition = {
  title: { type: String, required: true },
  text: { type: String, required: true }
};

export type DailyMessageModule = {
  title: string;
  text: string;
};

export const DailyMessageModuleModel = applicationModel<DailyMessageModule>(
  "daily-message",
  dailyMessageModuleSchema
);
