import { DragonflyDbBase } from "../../../providers/dragonflydb/dragonflydb.base.ts";

export class AdminDashboardModuleCache extends DragonflyDbBase {
  constructor() {
    super("admin-dashboard-module");
  }
}
