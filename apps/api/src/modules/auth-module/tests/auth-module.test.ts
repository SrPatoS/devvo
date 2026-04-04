import { describe, it, expect } from "bun:test";
import { environment } from "../../../environment";

const PORT = environment.port || 3000;
const HOST = environment.host || "localhost";
const BASE_URL = `http://${HOST}:${PORT}`;
const API_KEY = String(environment.apiKey);

const generateRandomUser = () => {
  const id = Math.random().toString(36).substring(7);
  return {
    name: `Auth Test User ${id}`,
    email: `auth_test_${id}@example.com`,
    password: "password123",
    difficultyLevel: "BEGINNER",
    interestedLanguages: ["javascript", "typescript"],
  };
};

describe("Auth Module Integration Tests (E2E)", () => {
  let authToken: string;
  let refreshToken: string;
  let testUser: ReturnType<typeof generateRandomUser>;

  it("should create a user successfully to use in auth tests (POST /user)", async () => {
    testUser = generateRandomUser();

    const res = await fetch(`${BASE_URL}/user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      body: JSON.stringify(testUser),
    });

    const body = (await res.json()) as any;
    expect(res.status).toBe(200);
    expect(body.success).toBe(true);
  });

  it("should fail login with wrong password (POST /auth/login)", async () => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      body: JSON.stringify({
        email: testUser.email,
        password: "wrongpassword",
      }),
    });

    // Should return 400 or 401
    expect(res.status).not.toBe(200);
  });

  it("should login successfully with correct credentials (POST /auth/login)", async () => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      body: JSON.stringify({
        email: testUser.email,
        password: testUser.password,
      }),
    });

    const body = (await res.json()) as any;
    expect(res.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data.token).toBeDefined();
    expect(body.data.refreshToken).toBeDefined();

    authToken = body.data.token;
    refreshToken = body.data.refreshToken;
  });

  it("should access session with valid token (GET /auth/session)", async () => {
    const res = await fetch(`${BASE_URL}/auth/session`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${authToken}`,
        "x-api-key": API_KEY,
      },
    });

    const body = (await res.json()) as any;
    expect(res.status).toBe(200);
    expect(body.data).toBeDefined();
    expect(body.data.email).toBe(testUser.email);
  });

  it("should refresh token successfully (POST /auth/refresh-token)", async () => {
    const res = await fetch(`${BASE_URL}/auth/refresh-token`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      body: JSON.stringify({
        refreshToken: refreshToken,
      }),
    });

    const body = (await res.json()) as any;
    expect(res.status).toBe(200);
    expect(body.data.token).toBeDefined();
    expect(body.data.refreshToken).toBeDefined();

    // Update tokens for future tests
    authToken = body.data.token;
    refreshToken = body.data.refreshToken;
  });

  it("should logout successfully (POST /auth/logout)", async () => {
    const res = await fetch(`${BASE_URL}/auth/logout`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${authToken}`,
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      body: JSON.stringify({
        refreshToken: refreshToken,
      }),
    });

    expect(res.status).toBe(200);
  });
});
