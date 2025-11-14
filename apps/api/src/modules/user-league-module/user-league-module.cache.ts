import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class UserLeagueModuleCache extends DragonflyDbBase {
  constructor() {
    super("user-league-module");
  }
}
