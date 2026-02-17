import { DragonflyDbBase } from "../../../providers/dragonflydb/dragonflydb.base.ts";

export class PostModuleCache extends DragonflyDbBase {
  constructor() {
    super("post-module");
  }
}
