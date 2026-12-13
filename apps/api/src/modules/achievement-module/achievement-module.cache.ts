import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class AchievementModuleCache extends DragonflyDbBase {
  constructor() {
    super("achievement-module");
  }
}
