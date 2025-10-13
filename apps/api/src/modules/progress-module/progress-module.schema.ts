import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const progressModuleSchema: SchemaDefinition = {
  userId: { type: String, required: true, index: true },
  unitId: { type: String, required: true },
  lessonId: { type: String },
  practiceId: { type: String },
  completedLessons: { type: [String], default: [] },
  completedPractices: { type: [String], default: [] },
  xpEarned: { type: Number, default: 0 },
  lastAccessedAt: { type: Date, default: Date.now },
};

export type ProgressModule = {
  userId: string;
  unitId: string;
  lessonId?: string;
  practiceId?: string;
  completedLessons: string[];
  completedPractices: string[];
  xpEarned: number;
  lastAccessedAt: Date;
};

export const ProgressModuleModel = applicationModel<ProgressModule>(
  "progress",
  progressModuleSchema
);
