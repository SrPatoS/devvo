import { type SchemaDefinition } from "mongoose";
import {
  applicationModel,
  type BaseProperties,
} from "../../application/model/application.model.ts";

export enum UserAuthOption {
  DEFAULT = "default",
  GOOGLE = "google",
}

export const UserModuleSchema: SchemaDefinition = {
  name: { type: String, required: true },
  username: { type: String, required: false, unique: true, sparse: true },
  email: { type: String, required: true, unique: true, index: true },
  password: { type: String },
  bio: { type: String, required: false, default: null },
  profilePicture: { type: String, required: false, default: null },
  device: {
    model: { type: String, required: false },
    os: { type: String, required: false },
    osVersion: { type: String, required: false },
  },
  auth: {
    type: String,
    required: false,
    enum: UserAuthOption,
    default: "default",
  },
  levelId: { type: String, required: false, default: null, index: true },
  level: { type: Number, required: false, default: 1 },
  xp: { type: Number, required: false, default: 0 },
  stars: { type: Number, required: false, default: 0 },
  levelTitle: { type: String, required: false, default: null },
  leagueId: { type: String, required: false, default: null, index: true },
  leagueTitle: { type: String, required: false, default: null },
  deletionScheduledAt: { type: Date, required: false, default: null },
  difficultyLevel: {
    type: String,
    enum: ["BEGINNER", "INTERMEDIATE", "ADVANCED"],
    default: "BEGINNER",
  },
  interestedLanguages: { type: [String], default: [] },
  pushToken: { type: String, default: null },
  dailyGoal: { type: Number, default: 100, min: 10, max: 1000 },
  points: { type: Number, default: 0 },
  hearts: { type: Number, default: 5 },
  maxHearts: { type: Number, default: 5 },
  lastHeartRegen: { type: Date, default: Date.now },
  currentTheme: { type: String, default: "default" },
};

export type UserModule = {
  name: string;
  username?: string | null;
  email: string;
  password: string;
  bio?: string | null;
  profilePicture?: string | null;
  device?: {
    model: string;
    os: string;
    osVersion: string;
  } | null;
  isActive: boolean;
  auth: UserAuthOption;
  levelId: string | null;
  level: number;
  xp: number;
  stars: number;
  levelTitle: string | null;
  leagueId: string | null;
  leagueTitle: string | null;
  deletionScheduledAt?: Date | null;
  difficultyLevel: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  interestedLanguages: string[];
  pushToken: string | null;
  dailyGoal: number;
  points: number;
  hearts: number;
  maxHearts: number;
  lastHeartRegen: Date;
  currentTheme: string;
} & BaseProperties;

export const UserModuleModel = applicationModel<UserModule>(
  "user",
  UserModuleSchema
);
