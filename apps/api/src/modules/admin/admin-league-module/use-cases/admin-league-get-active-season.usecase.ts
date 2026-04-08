import { LeagueSeasonModuleModel } from "../../../league-season-module/league-season-module.schema.ts";

export class AdminLeagueGetActiveSeasonUseCase {
  async handle() {
    return await LeagueSeasonModuleModel.findOne({ isActive: true });
  }
}
