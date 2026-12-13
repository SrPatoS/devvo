import type { SchemaDefinition } from "mongoose";
import { applicationModel } from "../../application/model/application.model.ts";

const leagueSeasonModuleSchema: SchemaDefinition = {
  number: { type: Number, required: true, unique: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  isActive: { type: Boolean, required: true, default: true },
};

export type LeagueSeasonModule = {
  number: number;
  startDate: Date;
  endDate: Date;
  isActive: boolean;
};

export const LeagueSeasonModuleModel = applicationModel<LeagueSeasonModule>(
  "league-season",
  leagueSeasonModuleSchema
);
