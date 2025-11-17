import { createHash } from "crypto";

export class HashHelper {
  static hashMd5(input: string): string {
    return createHash("md5").update(input).digest("hex");
  }
}
