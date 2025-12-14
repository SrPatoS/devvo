import { DragonflyDbBase } from "../../providers/dragonflydb/dragonflydb.base.ts";

export class SandboxModuleCache extends DragonflyDbBase {
  constructor() {
    super("sandbox-module");
  }

  setListChallenges(language: string, data: any) {
    return this.set(`list:${language}`, data, 3600);
  }

  getListChallenges(language: string) {
    return this.get(`list:${language}`);
  }
}
