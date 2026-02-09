import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class BetaTestModuleCache extends DragonflyDbBase {
  constructor() {
    super("beta-test-module");
  }
}
