import { describe, it, expect } from "bun:test";
import { environment } from "../../../environment";

const PORT = environment.port || 3000;
const HOST = environment.host || "localhost";
const BASE_URL = `http://${HOST}:${PORT}`;
const API_KEY = String(environment.apiKey);

const generateRandomUser = () => {
  const id = Math.random().toString(36).substring(7);
  return {
    name: `Friend Test User ${id}`,
    email: `friend_test_${id}@example.com`,
    password: "password123",
    difficultyLevel: "BEGINNER",
    interestedLanguages: ["javascript"],
  };
};

describe("Friendship Module Integration Tests (E2E)", () => {
  let userA: any;
  let tokenA: string;
  let idA: string;

  let userB: any;
  let tokenB: string;
  let idB: string;

  let friendshipId: string;

  it("should create two users and login to get their tokens and IDs", async () => {
    // Helper to create and authenticate a user
    const setupUser = async () => {
      const u = generateRandomUser();
      // 1. Create
      await fetch(`${BASE_URL}/user`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": API_KEY },
        body: JSON.stringify(u),
      });

      // 2. Login
      const loginRes = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": API_KEY },
        body: JSON.stringify({ email: u.email, password: u.password }),
      });
      const loginBody = (await loginRes.json()) as any;
      const token = loginBody.data.token;

      // 3. Get profile for ID
      const profileRes = await fetch(`${BASE_URL}/user/profile`, {
        headers: { Authorization: `Bearer ${token}`, "x-api-key": API_KEY },
      });
      const profileBody = (await profileRes.json()) as any;

      return { user: u, token, id: profileBody.data._id };
    };

    const dataA = await setupUser();
    userA = dataA.user;
    tokenA = dataA.token;
    idA = dataA.id;

    const dataB = await setupUser();
    userB = dataB.user;
    tokenB = dataB.token;
    idB = dataB.id;

    expect(idA).toBeDefined();
    expect(idB).toBeDefined();
    expect(idA).not.toBe(idB);
  });

  it("user A should send a friend request to user B (POST /friendship/request)", async () => {
    const res = await fetch(`${BASE_URL}/friendship/request`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${tokenA}`,
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      body: JSON.stringify({ friendId: idB }),
    });

    const body = (await res.json()) as any;
    expect(res.status).toBe(200);
    expect(body.success).toBe(true);
  });

  it("user B should see the pending request (GET /friendship/pending)", async () => {
    const res = await fetch(`${BASE_URL}/friendship/pending`, {
      headers: {
        Authorization: `Bearer ${tokenB}`,
        "x-api-key": API_KEY,
      },
    });

    const body = (await res.json()) as any;
    expect(res.status).toBe(200);
    expect(Array.isArray(body.data)).toBe(true);
    
    // Find request from user A
    const pendingReq = body.data.find((f: any) => f.requesterId === idA || f.requester?._id === idA);
    expect(pendingReq).toBeDefined();
    friendshipId = pendingReq._id; // Store to accept
  });

  it("user B should accept the friend request (POST /friendship/:id/accept)", async () => {
    const res = await fetch(`${BASE_URL}/friendship/${friendshipId}/accept`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${tokenB}`,
        "x-api-key": API_KEY,
      },
    });

    const body = (await res.json()) as any;
    expect(res.status).toBe(200);
    expect(body.success).toBe(true);
  });

  it("user A and user B should now be on each other's friend list (GET /friendship/list)", async () => {
    // Check A's list
    const resA = await fetch(`${BASE_URL}/friendship/list`, {
      headers: { Authorization: `Bearer ${tokenA}`, "x-api-key": API_KEY },
    });
    const bodyA = (await resA.json()) as any;
    expect(bodyA.data.some((f: any) => f._id === idB || f.friendId === idB)).toBe(true);

    // Check B's list
    const resB = await fetch(`${BASE_URL}/friendship/list`, {
      headers: { Authorization: `Bearer ${tokenB}`, "x-api-key": API_KEY },
    });
    const bodyB = (await resB.json()) as any;
    expect(bodyB.data.some((f: any) => f._id === idA || f.friendId === idA)).toBe(true);
  });

  it("user A should be able to remove user B (DELETE /friendship/:friendId)", async () => {
    const res = await fetch(`${BASE_URL}/friendship/${idB}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${tokenA}`,
        "x-api-key": API_KEY,
      },
    });

    const body = (await res.json()) as any;
    expect(res.status).toBe(200);
    expect(body.success).toBe(true);

    // Verify list is empty or doesn't have B
    const resList = await fetch(`${BASE_URL}/friendship/list`, {
      headers: { Authorization: `Bearer ${tokenA}`, "x-api-key": API_KEY },
    });
    const bodyList = (await resList.json()) as any;
    expect(bodyList.data.some((f: any) => f._id === idB || f.friendId === idB)).toBe(false);
  });
});
