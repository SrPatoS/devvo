import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class PracticeModuleCache extends DragonflyDbBase {
  constructor() {
    super("practice-module");
  }
}
