import { describe, expect, it } from "bun:test";
import { generateSlug } from "../application/helper/slug.helper.ts";
import { HashHelper } from "../application/helper/hash.helper.ts";
import { QueryHelper } from "../application/helper/query.helper.ts";
import { AuthLoginValidationSchema, AuthRefreshValidationSchema } from "../modules/auth-module/auth-module.validation.ts";
import { CreateUserValidationSchema } from "../modules/user-module/user-module.validation.ts";
import { StoreItemPurchaseValidationSchema } from "../modules/store-module/store-module.validation.ts";

describe("pure helpers", () => {
  it("creates stable slugs from accents and punctuation", () => {
    expect(generateSlug("  Lógica & Prática  ")).toBe("logica-pratica");
  });

  it("hashes and verifies passwords", async () => {
    const hash = await HashHelper.passwordHash("secret-password");
    expect(hash).not.toBe("secret-password");
    expect(await HashHelper.passwordVerify(hash, "secret-password")).toBe(true);
    expect(await HashHelper.passwordVerify(hash, "wrong-password")).toBe(false);
  });

  it("returns a same-day query range and a future Sunday", () => {
    const range = QueryHelper.currentTodayRangeQuery();
    expect(range.$gte).toBeInstanceOf(Date);
    expect(range.$lte).toBeInstanceOf(Date);
    expect(range.$lte.getTime()).toBeGreaterThan(range.$gte.getTime());
    expect(QueryHelper.getNextSunday().getTime()).toBeGreaterThan(Date.now());
  });
});

describe("request validation", () => {
  it("accepts valid login and rejects malformed login", () => {
    expect(AuthLoginValidationSchema.safeParse({ email: "a@b.com", password: "123456" }).success).toBe(true);
    expect(AuthLoginValidationSchema.safeParse({ email: "invalid", password: "123" }).success).toBe(false);
  });

  it("requires both refresh tokens", () => {
    expect(AuthRefreshValidationSchema.safeParse({ refreshToken: "r", expiredAccessToken: "a" }).success).toBe(true);
    expect(AuthRefreshValidationSchema.safeParse({ refreshToken: "r" }).success).toBe(false);
  });

  it("validates user creation and store purchases", () => {
    expect(CreateUserValidationSchema.safeParse({ name: "Valid User", email: "valid@example.com", password: "123456" }).success).toBe(true);
    expect(CreateUserValidationSchema.safeParse({ name: "x", email: "bad", password: "123" }).success).toBe(false);
    expect(StoreItemPurchaseValidationSchema.safeParse({ itemId: "item-1" }).success).toBe(true);
    expect(StoreItemPurchaseValidationSchema.safeParse({}).success).toBe(false);
  });
});
