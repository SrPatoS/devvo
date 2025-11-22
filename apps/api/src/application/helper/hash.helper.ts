import { createHash } from "crypto";

export class HashHelper {
  static hashMd5(input: string): string {
    return createHash("md5").update(input).digest("hex");
  }

  static async passwordHash(input: string): Promise<string> {
    return await Bun.password.hash(input, {
      algorithm: "argon2id",
      memoryCost: 65536,
      timeCost: 3,
    });
  }

  static async passwordVerify(hash: string, input: string): Promise<boolean> {
    return await Bun.password.verify(input, hash);
  }
}
