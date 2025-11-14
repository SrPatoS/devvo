import { Schema, type SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const AnswerSchema = new Schema(
  {
    questionOrder: { type: Number, required: true },
    questionText: { type: String, required: true },
    selectedAnswerIndex: { type: Number, required: true },
    selectedAnswerText: { type: String, required: true },
    isCorrect: { type: Boolean, required: true },
  },
  { _id: false }
);

const practiceResultModuleSchema: SchemaDefinition = {
  userId: { type: String, required: true, index: true },
  unitId: { type: String, required: true },
  lessonId: { type: String, required: true },
  practiceId: { type: String, required: true },
  score: { type: Number, required: true },
  stars: { type: Number, required: true },
  xpEarned: { type: Number, required: true },
  answers: { type: [AnswerSchema], required: true },
  attemptedAt: { type: Date, default: Date.now },
  wrongAnswersCount: { type: Number, required: false, default: 0 },
  correctAnswersCount: { type: Number, required: false, default: 0 },
  isCompleted: { type: Boolean, required: false, default: false },
};

export type PracticeResultModule = {
  userId: string;
  unitId: string;
  lessonId: string;
  practiceId: string;
  score: number;
  stars: number;
  xpEarned: number;
  wrongAnswersCount: number;
  correctAnswersCount: number;
  answers: {
    questionOrder: number;
    questionText: string;
    selectedAnswerIndex: number;
    selectedAnswerText: string;
    isCorrect: boolean;
  }[];
  attemptedAt: Date;
  isCompleted: boolean;
};

export const PracticeResultModuleModel = applicationModel<PracticeResultModule>(
  "practice-result",
  practiceResultModuleSchema
);
