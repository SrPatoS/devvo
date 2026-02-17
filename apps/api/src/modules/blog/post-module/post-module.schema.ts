import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../../application/model/application.model.ts";

const PostModuleSchema: SchemaDefinition = {
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, index: true },
  summary: { type: String, required: true },
  content: { type: String, required: true }, // Markdown or HTML
  coverImage: { type: String }, // URL
  tags: [{ type: String, index: true }],
  category: { type: String, required: true, index: true }, // e.g., "Frontend", "Backend", "AI"
  search: { type: String, required: true, index: true }, // Concatenated searchable text
  status: {
    type: String,
    enum: ["draft", "published", "archived"],
    default: "draft",
    index: true
  },
  readingTime: { type: Number }, // in minutes
  publishedAt: { type: Date },
  views: { type: Number, default: 0 },
  quiz: [{
    question: { type: String, required: true },
    options: [{ type: String, required: true }],
    correctAnswer: { type: Number, required: true }, // Index of correct option
    explanation: { type: String } // Optional explanation after answer
  }]
};

export type QuizQuestion = {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
};

export type PostModule = {
  title: string;
  slug: string;
  summary: string;
  content: string;
  coverImage?: string;
  tags: string[];
  category: string;
  search: string;
  status: "draft" | "published" | "archived";
  readingTime?: number;
  publishedAt?: Date;
  views: number;
  quiz?: QuizQuestion[];
  createdAt?: Date;
  updatedAt?: Date;
};

export const PostModuleModel = applicationModel<PostModule>(
  "Post",
  PostModuleSchema
);
