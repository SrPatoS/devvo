import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class LessonModuleCache extends DragonflyDbBase {
  constructor() {
    super("lesson-module");
  }
}
