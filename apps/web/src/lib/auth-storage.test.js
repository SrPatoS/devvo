import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { authStorage } from "./auth-storage";

const memoryStorage = () => {
  const data = new Map();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
  };
};

beforeEach(() => {
  globalThis.localStorage = memoryStorage();
});

afterEach(() => {
  delete globalThis.localStorage;
});

describe("authStorage", () => {
  it("persists both tokens for a shared web session", () => {
    authStorage.save({ token: "access", refreshToken: "refresh" });

    expect(authStorage.getAccessToken()).toBe("access");
    expect(authStorage.getRefreshToken()).toBe("refresh");
  });

  it("clears both tokens when the session ends", () => {
    authStorage.save({ token: "access", refreshToken: "refresh" });
    authStorage.clear();

    expect(authStorage.getAccessToken()).toBeNull();
    expect(authStorage.getRefreshToken()).toBeNull();
  });
});
