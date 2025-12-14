import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const sandboxProgressSchema: SchemaDefinition = {
  userId: { type: String, required: true, index: true },
  challengeId: { type: String, required: true },
  completedAt: { type: Date, default: Date.now },
  pointsAwarded: { type: Number, required: true },
  code: { type: String, required: true },
  language: { type: String, required: true }
};

export type SandboxProgress = {
  _id: string;
  userId: string;
  challengeId: string;
  completedAt: Date;
  pointsAwarded: number;
  code: string;
  language: string;
};

export const SandboxProgressModel = applicationModel<SandboxProgress>(
  "sandbox_progress",
  sandboxProgressSchema
);
