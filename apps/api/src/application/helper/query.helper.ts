import { DateTime } from "luxon";

const tz = "America/Sao_Paulo";
export class QueryHelper {
  static currentTodayRangeQuery() {
    const today = DateTime.now().setZone(tz);
    const start = today.startOf("day").toJSDate();
    const end = today.endOf("day").toJSDate();

    return {
      $gte: start,
      $lte: end,
    };
  }

  static toLocalDate(date: Date) {
    return DateTime.fromJSDate(date).setZone(tz);
  }
}
