import { DragonflyDbBase } from "../../../providers/dragonflydb/dragonflydb.base.ts";

export class AdminAuthModuleCache extends DragonflyDbBase {
  constructor() {
    super("admin-auth-module");
  }
}
