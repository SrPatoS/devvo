import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import type { Hono } from "hono";
import { createApp } from "../main.ts";
import { environment } from "../environment.ts";
import { providers } from "../providers/provider.ts";

type RequestCase = {
  name: string;
  path: string;
  method?: string;
  body?: unknown;
  authenticated?: boolean;
  allowsNotFound?: boolean;
};

describe("active API routes", () => {
  let app: Hono;
  let token: string;
  let refreshToken: string;
  let userId: string;

  const request = (path: string, init: RequestInit = {}) =>
    app.request(path, {
      ...init,
      headers: {
        "x-api-key": environment.apiKey,
        ...(init.body ? { "Content-Type": "application/json" } : {}),
        ...(init.headers ?? {}),
      },
    });

  const authenticatedRequest = (path: string, init: RequestInit = {}) =>
    request(path, {
      ...init,
      headers: { Authorization: `Bearer ${token}`, ...(init.headers ?? {}) },
    });

  beforeAll(async () => {
    app = await createApp();
    const suffix = crypto.randomUUID();
    const signup = await request("/user", {
      method: "POST",
      body: JSON.stringify({
        name: "Integration Test User",
        email: `integration-${suffix}@example.com`,
        password: "password123",
      }),
    });
    expect(signup.status).toBe(200);
    const signupBody = (await signup.json()) as any;
    token = signupBody.data.token;
    refreshToken = signupBody.data.refreshToken;

    const profile = await authenticatedRequest("/user/profile");
    userId = ((await profile.json()) as any).data._id;
  });

  afterAll(async () => {
    await Promise.all(providers.map((provider) => provider.destroy()));
  });

  it("rejects protected routes without a bearer token", async () => {
    const response = await request("/user/profile");
    expect(response.status).toBe(401);
  });

  it("covers every public route", async () => {
    const cases: RequestCase[] = [
      { name: "ping", path: "/ping" },
      { name: "reference", path: "/reference" },
      { name: "privacy terms", path: "/privacy-terms" },
      { name: "password reset code validation", path: "/password-reset/code", method: "POST", body: {} },
      { name: "password reset validation", path: "/password-reset/reset", method: "POST", body: {} },
      { name: "login validation", path: "/auth/login", method: "POST", body: {} },
      { name: "Google login validation", path: "/auth/google-auth", method: "POST", body: {} },
      { name: "refresh token", path: "/auth/refresh-token", method: "POST", body: { refreshToken } },
    ];

    for (const testCase of cases) {
      const response = await request(testCase.path, {
        method: testCase.method,
        body: testCase.body === undefined ? undefined : JSON.stringify(testCase.body),
      });
      expect(response.status, testCase.name).toBeLessThan(500);
      expect(response.status, testCase.name).not.toBe(404);
    }
  });

  it("covers every authenticated route", async () => {
    const missingId = "000000000000000000000000";
    const cases: RequestCase[] = [
      { name: "auth session", path: "/auth/session" },
      { name: "user profile", path: "/user/profile" },
      { name: "user history", path: "/user/history" },
      { name: "user activity stats", path: "/user/activity-stats" },
      { name: "user impulse", path: "/user/impulse" },
      { name: "user global ranking", path: "/user/global-ranking" },
      { name: "user level", path: "/user-level/level" },
      { name: "units", path: "/unit" },
      { name: "lesson by unit", path: `/lesson/by-unit/${missingId}` },
      { name: "practice by lesson", path: `/practice/by-lesson/${missingId}` },
      { name: "practice indicators", path: "/practice-result/indicators" },
      { name: "practice result validation", path: "/practice-result/complete", method: "POST", body: {} },
      { name: "league leaderboard", path: "/league/leaderboard" },
      { name: "user achievements", path: "/user-achievements" },
      { name: "friend list", path: "/friendship/list" },
      { name: "friend pending", path: "/friendship/pending" },
      { name: "friend search", path: "/friendship/search?query=test" },
      { name: "friend ranking", path: "/friendship/ranking" },
      { name: "friend profile", path: `/friendship/profile/${missingId}`, allowsNotFound: true },
      { name: "friend request validation", path: "/friendship/request", method: "POST", body: {} },
      { name: "friend accept", path: `/friendship/${missingId}/accept`, method: "POST", allowsNotFound: true },
      { name: "friend reject", path: `/friendship/${missingId}/reject`, method: "POST", allowsNotFound: true },
      { name: "friend remove", path: `/friendship/${missingId}`, method: "DELETE", allowsNotFound: true },
      { name: "transaction history", path: "/transaction/history" },
      { name: "transaction validation", path: "/transaction", method: "POST", body: {} },
      { name: "store items", path: "/store/items" },
      { name: "store inventory", path: "/store/inventory" },
      { name: "store purchase validation", path: "/store/purchase", method: "POST", body: {} },
      { name: "store theme", path: "/store/set-theme", method: "POST", body: { themeId: missingId } },
      { name: "achievements", path: "/achievement" },
      { name: "banners", path: "/banner" },
      { name: "banner validation", path: "/banner/complete", method: "POST", body: {} },
      { name: "error report", path: "/error-report", method: "POST", body: { errorMessage: "integration test" } },
      { name: "update profile", path: "/user/profile", method: "PUT", body: { name: "Updated Integration User" } },
      { name: "onboarding preferences", path: "/user/onboarding-preferences", method: "PATCH", body: { difficultyLevel: "BEGINNER", interestedLanguages: ["javascript"] } },
      { name: "push token", path: "/user/push-token", method: "PATCH", body: { pushToken: "test-token" } },
      { name: "deduct heart", path: "/user/deduct-heart", method: "PATCH" },
      { name: "change password validation", path: "/user/change-password", method: "POST", body: {} },
    ];

    for (const testCase of cases) {
      const response = await authenticatedRequest(testCase.path, {
        method: testCase.method,
        body: testCase.body === undefined ? undefined : JSON.stringify(testCase.body),
      });
      expect(response.status, testCase.name).toBeLessThan(500);
      if (!testCase.allowsNotFound) {
        expect(response.status, testCase.name).not.toBe(404);
      }
    }

    expect(userId).toBeDefined();
  });

  it("logs out and requests account deletion", async () => {
    const logout = await authenticatedRequest("/auth/logout", {
      method: "POST",
      body: JSON.stringify({ refreshToken }),
    });
    expect(logout.status).toBeLessThan(500);

    const deletion = await authenticatedRequest("/user/account", { method: "DELETE" });
    expect(deletion.status).toBeLessThan(500);
  });
});
