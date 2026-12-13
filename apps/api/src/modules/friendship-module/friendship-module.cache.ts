import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class FriendshipModuleCache extends DragonflyDbBase {
  constructor() {
    super("friendship");
  }
}
