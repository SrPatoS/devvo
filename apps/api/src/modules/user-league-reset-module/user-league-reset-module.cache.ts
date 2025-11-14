import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class UserLeagueResetModuleCache extends DragonflyDbBase {
  constructor() {
    super("user-league-reset-module");
  }
}
