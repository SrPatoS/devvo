import { afterAll, beforeAll, describe, expect, it } from "bun:test";
import type { Hono } from "hono";
import { createApp } from "../main.ts";
import { environment } from "../environment.ts";
import { providers } from "../providers/provider.ts";

describe("API integration environment", () => {
  let app: Hono;

  beforeAll(async () => {
    app = await createApp();
  });

  afterAll(async () => {
    await Promise.all(providers.map((provider) => provider.destroy()));
  });

  it("starts with an in-memory MongoDB and serves GET /ping", async () => {
    const response = await app.request("/ping", {
      headers: { "x-api-key": environment.apiKey },
    });

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ success: true });
  });
});
