import type { SchemaDefinition } from "mongoose";
import { Schema } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

export interface CodeExample {
  title: string;
  code: string;
  explanation: string;
}

export interface LessonModule {
  title: string;
  unitId: string;
  unitTitle: string;
  theoryText: string;
  tips?: string[];
  codeExamples: CodeExample[];
  practiceText?: string;
  practiceXP?: number;
  practiceExercises?: number;
}

const CodeExampleSchema = new Schema<CodeExample>(
  {
    title: { type: String, required: true },
    code: { type: String, required: true },
    explanation: { type: String, required: true },
  },
  { _id: false }
);

const lessonSchema: SchemaDefinition = {
  title: { type: String, required: true },
  unitId: { type: String, required: true },
  unitTitle: { type: String, required: true },
  theoryText: { type: String, required: true },
  tips: { type: [String], default: [] },
  codeExamples: { type: [CodeExampleSchema], default: [] },
  practiceText: { type: String },
  practiceXP: { type: Number, default: 0 },
  practiceExercises: { type: Number, default: 0 },
};

export const LessonModuleModel = applicationModel<LessonModule>(
  "lesson",
  lessonSchema
);
