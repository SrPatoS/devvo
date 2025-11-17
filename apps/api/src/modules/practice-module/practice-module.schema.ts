import { Schema, type SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

export interface Question {
  question: string;
  code?: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  order: number;
}

export interface PracticeModule {
  title: string;
  lessonId: string;
  questions: Question[];
  achievements?: {
    name: string;
    icon: string;
  }[];
}

const QuestionSchema = new Schema<Question>(
  {
    question: { type: String, required: true },
    code: { type: String },
    options: { type: [String], required: true },
    correctAnswer: { type: Number, required: true },
    explanation: { type: String, required: true },
    order: { type: Number, required: true },
  },
  { _id: false }
);

const achievement = new Schema(
  {
    name: { type: String, required: true },
    icon: { type: String, required: true },
  },
  {
    _id: false,
  }
);

const practiceModuleScheme: SchemaDefinition = {
  title: { type: String, required: true },
  lessonId: { type: String, required: true, index: true },
  questions: { type: [QuestionSchema], default: [] },
  achievements: { type: [achievement], required: false },
};

export const PracticeModuleModel = applicationModel<PracticeModule>(
  "practice",
  practiceModuleScheme
);
