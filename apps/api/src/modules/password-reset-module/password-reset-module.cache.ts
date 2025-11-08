import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class PasswordResetModuleCache extends DragonflyDbBase {
  constructor() {
    super("password-reset-module");
  }
}
