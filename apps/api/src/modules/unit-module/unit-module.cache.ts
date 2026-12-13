import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class UnitModuleCache extends DragonflyDbBase {
  constructor() {
    super("unit-module");
  }
}
