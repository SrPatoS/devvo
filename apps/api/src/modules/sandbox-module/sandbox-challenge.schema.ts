import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const sandboxChallengeSchema: SchemaDefinition = {
  title: { type: String, required: true },
  description: { type: String, required: true },
  language: { type: String, required: true },
  difficultyId: { type: String, required: true }, // Using ID string like "BEGINNER"
  points: { type: Number, required: true },
  initialCode: { type: String, required: false },
  testCases: [
    {
      input: String,
      expectedOutput: String,
      isHidden: Boolean,
    },
  ],
};

export type SandboxChallenge = {
  _id: string;
  title: string;
  description: string;
  language: string;
  difficultyId: string;
  points: number;
  initialCode?: string;
  testCases: {
    input: string;
    expectedOutput: string;
    isHidden: boolean;
  }[];
};

export const SandboxChallengeModel = applicationModel<SandboxChallenge>(
  "sandbox_challenge",
  sandboxChallengeSchema
);
