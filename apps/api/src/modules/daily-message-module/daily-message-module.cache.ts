import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class DailyMessageModuleCache extends DragonflyDbBase {
  constructor() {
    super("daily-message-module");
  }
}
