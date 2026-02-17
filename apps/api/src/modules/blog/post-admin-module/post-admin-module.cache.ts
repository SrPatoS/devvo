import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class PostAdminModuleCache extends DragonflyDbBase {
  constructor() {
    super("post-admin-module");
  }
}
