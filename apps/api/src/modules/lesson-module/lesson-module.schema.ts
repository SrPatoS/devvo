import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

export interface LessonModule {
  title: string;
  unitId: string; // Foreign key to Unit
  unitTitle: string; // Denormalized for easier display
  practiceText?: string; // Optional intro text for practice
  practiceXP?: number;
  practiceExercises?: number;
}

const lessonSchema: SchemaDefinition = {
  title: { type: String, required: true },
  unitId: { type: String, required: true, index: true },
  unitTitle: { type: String, required: true },
  practiceText: { type: String },
  practiceXP: { type: Number, default: 0 },
  practiceExercises: { type: Number, default: 0 },
};

export const LessonModuleModel = applicationModel<LessonModule>(
  "lesson",
  lessonSchema
);
