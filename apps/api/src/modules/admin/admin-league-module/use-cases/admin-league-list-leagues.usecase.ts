import { UserLeagueModuleModel } from "../../../user-league-module/user-league-module.schema.ts";

export class AdminLeagueListLeaguesUseCase {
  async handle() {
    return await UserLeagueModuleModel.find().sort({ order: 1 });
  }
}
