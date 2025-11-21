import { LeagueSeasonModuleModel } from "../league-season-module.schema.ts";

export class LeagueSeasonStartUseCase {
  async handle() {
    // 1. Check if there is already an active season
    const activeSeason = await LeagueSeasonModuleModel.findOne({
      isActive: true,
    });

    if (activeSeason) {
      throw new Error("There is already an active season.");
    }

    // 2. Calculate dates
    // Start: Now
    // End: 7 days from now
    const now = new Date();
    const endDate = new Date(now);
    endDate.setDate(endDate.getDate() + 7);

    // 3. Get next season number
    const lastSeason = await LeagueSeasonModuleModel.findOne().sort({
      number: -1,
    });
    const nextNumber = lastSeason ? lastSeason.number + 1 : 1;

    // 4. Create Season
    await LeagueSeasonModuleModel.create({
      number: nextNumber,
      startDate: now,
      endDate: endDate,
      isActive: true,
    });
  }
}
