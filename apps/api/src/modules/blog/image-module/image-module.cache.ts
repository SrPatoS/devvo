import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class ImageModuleCache extends DragonflyDbBase {
  constructor() {
    super("image-module");
  }
}
