import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class UserProgressionModuleCache extends DragonflyDbBase {
  constructor() {
    super("user-progression-module");
  }
}
