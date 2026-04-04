import { describe, it, expect } from "bun:test";
import { environment } from "../../../environment";

const PORT = environment.port || 3000;
const HOST = environment.host || "localhost";
const BASE_URL = `http://${HOST}:${PORT}`;
const API_KEY = String(environment.apiKey);

const generateRandomUser = () => {
  const id = Math.random().toString(36).substring(7);
  return {
    name: `Store Test User ${id}`,
    email: `store_test_${id}@example.com`,
    password: "password123",
    difficultyLevel: "BEGINNER",
    interestedLanguages: ["javascript"],
  };
};

describe("Store Module Integration Tests (E2E)", () => {
  let authToken: string;

  it("should create a user and login to get auth token", async () => {
    const user = generateRandomUser();

    // Create user
    await fetch(`${BASE_URL}/user`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": API_KEY },
      body: JSON.stringify(user),
    });

    // Login
    const loginRes = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-api-key": API_KEY },
      body: JSON.stringify({ email: user.email, password: user.password }),
    });

    const body = (await loginRes.json()) as any;
    expect(loginRes.status).toBe(200);
    authToken = body.data.token;
  });

  it("should list store items (GET /store/items)", async () => {
    const res = await fetch(`${BASE_URL}/store/items`, {
      headers: {
        Authorization: `Bearer ${authToken}`,
        "x-api-key": API_KEY,
      },
    });

    const body = (await res.json()) as any;
    expect(res.status).toBe(200);
    expect(Array.isArray(body.data)).toBe(true);
  });

  it("should get user inventory (GET /store/inventory)", async () => {
    const res = await fetch(`${BASE_URL}/store/inventory`, {
      headers: {
        Authorization: `Bearer ${authToken}`,
        "x-api-key": API_KEY,
      },
    });

    const body = (await res.json()) as any;
    expect(res.status).toBe(200);
    expect(body.data).toBeDefined();
  });

  it("should block purchase with invalid item ID (POST /store/purchase)", async () => {
    const res = await fetch(`${BASE_URL}/store/purchase`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${authToken}`,
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      body: JSON.stringify({
        itemId: "invalid-item-id-123",
      }),
    });

    // Depending on logic, it should either be 400 Bad Request or 404 Not Found
    expect(res.status).not.toBe(200);
  });

  it("should block setting invalid theme (POST /store/set-theme)", async () => {
    const res = await fetch(`${BASE_URL}/store/set-theme`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${authToken}`,
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      body: JSON.stringify({
        themeId: "invalid-theme",
      }),
    });

    expect(res.status).not.toBe(200);
  });
});
