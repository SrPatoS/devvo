import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class TransactionModuleCache extends DragonflyDbBase {
  constructor() {
    super("transaction-module");
  }
}
