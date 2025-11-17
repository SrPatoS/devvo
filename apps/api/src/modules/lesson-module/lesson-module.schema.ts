import type { SchemaDefinition } from "mongoose";
import { Schema } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

export interface ContentBlock {
  type: "heading" | "paragraph" | "code" | "list";
  content: string | string[];
  level?: 1 | 2 | 3;
}

export interface CodeExample {
  title: string;
  code: string;
  explanation: ContentBlock[];
}

export interface ExternalResource {
  title: string;
  description: string;
  url: string;
  icon: string;
}

export interface LessonModule {
  title: string;
  unitId: string;
  unitTitle: string;
  content: ContentBlock[];
  tips?: string[];
  codeExamples: CodeExample[];
  externalResources?: ExternalResource[];
  practiceText?: string;
  practiceXP?: number;
  practiceExercises?: number;
}

const ContentBlockSchema = new Schema<ContentBlock>(
  {
    type: {
      type: String,
      enum: ["heading", "paragraph", "code", "list"],
      required: true,
    },
    content: { type: Schema.Types.Mixed, required: true },
    level: { type: Number, enum: [1, 2, 3] },
  },
  { _id: false }
);

const CodeExampleSchema = new Schema<CodeExample>(
  {
    title: { type: String, required: true },
    code: { type: String, required: true },
    explanation: { type: [ContentBlockSchema], default: [] },
  },
  { _id: false }
);

const ExternalResourceSchema = new Schema<ExternalResource>(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    url: { type: String, required: true },
    icon: { type: String, required: true },
  },
  { _id: false }
);

const lessonSchema: SchemaDefinition = {
  title: { type: String, required: true },
  unitId: { type: String, required: true, index: true },
  unitTitle: { type: String, required: true },
  content: { type: [ContentBlockSchema], required: true },
  tips: { type: [String], default: [] },
  codeExamples: { type: [CodeExampleSchema], default: [] },
  externalResources: { type: [ExternalResourceSchema], default: [] },
  practiceText: { type: String },
  practiceXP: { type: Number, default: 0 },
  practiceExercises: { type: Number, default: 0 },
};

export const LessonModuleModel = applicationModel<LessonModule>(
  "lesson",
  lessonSchema
);
