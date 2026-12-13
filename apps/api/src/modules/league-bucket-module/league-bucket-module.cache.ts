import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class LeagueBucketModuleCache extends DragonflyDbBase {
  constructor() {
    super("league-bucket-module");
  }
}
