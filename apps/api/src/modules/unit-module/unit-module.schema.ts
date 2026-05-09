import { Schema, type SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

// ── Question Types ──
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

// ── Embedded Lesson ──
export type ContentBlock = {
  type: "heading" | "paragraph" | "code" | "list";
  content: string | string[];
  level?: number;
};

export interface UnitLesson {
  title: string;
  content?: ContentBlock[];
  tips?: string[];
  codeExamples?: {
    title: string;
    code: string;
    explanation: ContentBlock[];
  }[];
  externalResources?: {
    title: string;
    description: string;
    url: string;
    icon: string;
  }[];
  practiceText?: string;
  practiceXP?: number;
  practiceExercises?: number;
}

// ── Embedded Practice ──
export interface UnitPractice {
  title: string;
  questions: Question[];
}

// ── Main Unit Type ──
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
  lesson: UnitLesson;
  practice: UnitPractice;
};

export type UnitStatus = "locked" | "available" | "in-progress" | "completed";

// ── Mongoose Sub-Schemas ──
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

// ── Main Schema ──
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
  languageId: { type: String, required: true, index: true },
  checked: { type: Boolean, default: false },

  // Embedded lesson
  lesson: {
    title: { type: String },
    content: { type: [Object], default: [] },
    tips: { type: [String], default: [] },
    codeExamples: { type: [Object], default: [] },
    externalResources: { type: [Object], default: [] },
    practiceText: { type: String },
    practiceXP: { type: Number, default: 10 },
    practiceExercises: { type: Number, default: 3 },
  },

  // Embedded practice
  practice: {
    title: { type: String },
    questions: { type: [QuestionSchema], default: [] },
  },
};

export const UnitModuleModel = applicationModel<UnitModule>(
  "unit",
  unitModuleSchema
);
