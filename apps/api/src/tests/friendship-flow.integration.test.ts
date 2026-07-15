import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import type { Hono } from "hono";
import { createApp } from "../main.ts";
import { environment } from "../environment.ts";
import { providers } from "../providers/provider.ts";

describe("friendship flow and authorization", () => {
  let app: Hono;
  let tokenA: string;
  let tokenB: string;
  let idA: string;
  let idB: string;
  let friendshipId: string;

  const request = (path: string, init: RequestInit = {}) => app.request(path, {
    ...init,
    headers: { "x-api-key": environment.apiKey, ...(init.body ? { "Content-Type": "application/json" } : {}), ...(init.headers ?? {}) },
  });
  const authenticated = (token: string, path: string, init: RequestInit = {}) =>
    request(path, { ...init, headers: { Authorization: `Bearer ${token}`, ...(init.headers ?? {}) } });

  beforeAll(async () => {
    app = await createApp();
    const createUser = async (label: string) => {
      const response = await request("/user", { method: "POST", body: JSON.stringify({ name: label, email: `${crypto.randomUUID()}@example.com`, password: "password123" }) });
      const body = await response.json() as any;
      const token = body.data.token;
      const profile = await authenticated(token, "/user/profile");
      return { token, id: ((await profile.json()) as any).data.id };
    };
    ({ token: tokenA, id: idA } = await createUser("Friendship User A"));
    ({ token: tokenB, id: idB } = await createUser("Friendship User B"));
  });

  afterAll(async () => { await Promise.all(providers.map((provider) => provider.destroy())); });

  it("creates, accepts, lists and removes a friendship", async () => {
    const sent = await authenticated(tokenA, "/friendship/request", { method: "POST", body: JSON.stringify({ friendId: idB }) });
    expect(sent.status).toBe(200);

    const pending = await authenticated(tokenB, "/friendship/pending");
    expect(pending.status).toBe(200);
    friendshipId = ((await pending.json()) as any).data[0].id;
    expect(friendshipId).toBeDefined();

    const accepted = await authenticated(tokenB, `/friendship/${friendshipId}/accept`, { method: "POST" });
    expect(accepted.status).toBe(200);

    const list = await authenticated(tokenA, "/friendship/list");
    expect(((await list.json()) as any).data).toEqual(expect.arrayContaining([expect.objectContaining({ id: idB })]));

    const removed = await authenticated(tokenA, `/friendship/${idB}`, { method: "DELETE" });
    expect(removed.status).toBe(200);
  });

  it("does not expose a user profile without authentication", async () => {
    expect((await request("/user/profile")).status).toBe(401);
  });
});
