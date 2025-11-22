import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class UserModuleCache extends DragonflyDbBase {
  constructor() {
    super("user-module");
  }
}
