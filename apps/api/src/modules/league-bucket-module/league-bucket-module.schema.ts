import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const leagueBucketUserSchema: SchemaDefinition = {
  userId: { type: String, required: true },
  xp: { type: Number, required: true, default: 0 },
  rank: { type: Number, required: true, default: 0 },
  name: { type: String, required: true },
  profilePicture: { type: String, required: false },
};

const leagueBucketModuleSchema: SchemaDefinition = {
  seasonId: { type: String, required: true, index: true },
  leagueId: { type: String, required: true, index: true },
  users: { type: [leagueBucketUserSchema], default: [] },
  isProcessed: { type: Boolean, required: true, default: false },
};

export type LeagueBucketUser = {
  userId: string;
  xp: number;
  rank: number;
  name: string;
  profilePicture?: string;
};

export type LeagueBucketModule = {
  seasonId: string;
  leagueId: string;
  users: LeagueBucketUser[];
  isProcessed: boolean;
};

export const LeagueBucketModuleModel = applicationModel<LeagueBucketModule>(
  "league-bucket",
  leagueBucketModuleSchema
);
