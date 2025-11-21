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
    // End: Next Sunday at 23:59:59
    const now = new Date();
    const endDate = new Date(now);
    
    // Calculate days until next Sunday (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
    const currentDay = endDate.getDay();
    const daysUntilSunday = currentDay === 0 ? 7 : 7 - currentDay;
    
    endDate.setDate(endDate.getDate() + daysUntilSunday);
    endDate.setHours(23, 59, 59, 999);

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
