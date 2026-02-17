import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class NewsletterModuleCache extends DragonflyDbBase {
  constructor() {
    super("newsletter-module");
  }
}
