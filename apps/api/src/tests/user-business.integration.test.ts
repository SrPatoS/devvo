import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import type { Hono } from "hono";
import { createApp } from "../main.ts";
import { environment } from "../environment.ts";
import { providers } from "../providers/provider.ts";

describe("user business rules", () => {
  let app: Hono;
  let token: string;
  let email: string;
  const oldPassword = "password123";
  const newPassword = "password456";

  const request = (path: string, init: RequestInit = {}) => app.request(path, {
    ...init,
    headers: {
      "x-api-key": environment.apiKey,
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...(init.headers ?? {}),
    },
  });
  const auth = (path: string, init: RequestInit = {}) => request(path, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, ...(init.headers ?? {}) },
  });

  beforeAll(async () => {
    app = await createApp();
    email = `${crypto.randomUUID()}@example.com`;
    const response = await request("/user", {
      method: "POST",
      body: JSON.stringify({ name: "User Business Test", email, password: oldPassword }),
    });
    expect(response.status).toBe(200);
    token = ((await response.json()) as any).data.token;
  });

  afterAll(async () => { await Promise.all(providers.map((provider) => provider.destroy())); });

  it("deducts hearts and never goes below zero", async () => {
    const profile = await auth("/user/profile");
    const initialHearts = ((await profile.json()) as any).data.hearts;
    expect(initialHearts).toBeGreaterThan(0);

    for (let index = 0; index < initialHearts + 2; index++) {
      const response = await auth("/user/deduct-heart", { method: "PATCH" });
      expect(response.status).toBe(200);
      expect(((await response.json()) as any).hearts).toBe(Math.max(0, initialHearts - index - 1));
    }
  });

  it("updates profile and persists the change", async () => {
    const update = await auth("/user/profile", {
      method: "PUT",
      body: JSON.stringify({ name: "Updated Business User", bio: "unit-flow" }),
    });
    expect(update.status).toBe(200);

    const profile = await auth("/user/profile");
    const data = (await profile.json()) as any;
    expect(data.data.name).toBe("Updated Business User");
    expect(data.data.bio).toBe("unit-flow");
  });

  it("changes password and rejects the old password", async () => {
    const changed = await auth("/user/change-password", {
      method: "POST",
      body: JSON.stringify({ currentPassword: oldPassword, newPassword }),
    });
    expect(changed.status).toBe(200);

    const oldLogin = await request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password: oldPassword }),
    });
    expect(oldLogin.status).not.toBe(200);

    const newLogin = await request("/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password: newPassword }),
    });
    expect(newLogin.status).toBe(200);
  });
});
