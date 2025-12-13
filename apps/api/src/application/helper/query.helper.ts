import { DateTime } from "luxon";
import { environment } from "../../environment.ts";

const tz = "America/Sao_Paulo";
export class QueryHelper {
  static currentTodayRangeQuery() {
    const today = DateTime.now().setZone(tz);
    const start = today.startOf("day").toJSDate();
    start.setUTCHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setUTCHours(23, 59, 59, 999);

    return {
      $gte: start,
      $lte: end,
    };
  }

  static toLocalDate(date: Date) {
    return DateTime.fromJSDate(date).setZone(tz);
  }

  static getNextSunday() {
    const today = new Date();
    const dayOfWeek = today.getDay();
    const daysUntilSunday = (7 - dayOfWeek) % 7 || 7;
    const nextSunday = new Date(today);
    nextSunday.setDate(today.getDate() + daysUntilSunday);
    nextSunday.setHours(0, 0, 0, 0);
    return nextSunday;
  }

  static getRefreshTokenExpiryDate() {
    return new Date(
      Date.now() + environment.refreshTokenExpiresIn * 24 * 60 * 60 * 1000
    );
  }
}
