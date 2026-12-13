import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class UserAchievementsModuleCache extends DragonflyDbBase {
  constructor() {
    super("user-achievements-module");
  }
}
