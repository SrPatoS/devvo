import { Schema, type SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

export enum QuestionType {
  MULTIPLE_CHOICE = "MULTIPLE_CHOICE",
  FILL_IN_THE_BLANK = "FILL_IN_THE_BLANK",
  TRUE_FALSE = "TRUE_FALSE",
}

export interface Question {
  type: QuestionType;
  question: string;
  code?: string;
  options?: string[];
  correctAnswer: number | string;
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
    type: {
      type: String,
      enum: Object.values(QuestionType),
      default: QuestionType.MULTIPLE_CHOICE,
    },
    question: { type: String, required: true },
    code: { type: String },
    options: { type: [String], required: false },
    correctAnswer: { type: Schema.Types.Mixed, required: true },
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
