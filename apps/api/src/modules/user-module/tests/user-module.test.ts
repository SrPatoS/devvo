import { describe, it, expect } from "bun:test";
import { environment } from "../../../environment";

// URL base da API
const PORT = environment.port || 3000;
const HOST = environment.host || "localhost";
const BASE_URL = `http://${HOST}:${PORT}`;
const API_KEY = String(environment.apiKey);

// Função auxiliar para gerar dados únicos
const generateRandomUser = () => {
  const id = Math.random().toString(36).substring(7);
  return {
    name: `Test User ${id}`,
    email: `test_${id}@example.com`,
    password: "password123",
    difficultyLevel: "BEGINNER",
    interestedLanguages: ["javascript", "typescript"],
  };
};

describe("User Module Integration Tests (E2E)", () => {
  let authToken: string;
  let testUser: ReturnType<typeof generateRandomUser>;

  it("should check if API is running (GET /ping)", async () => {
    try {
      const res = await fetch(`${BASE_URL}/ping`, {
        headers: {
          "x-api-key": API_KEY,
        },
      });
      expect(res.status).toBe(200);
    } catch (error) {
      console.error(
        `Erro ao conectar na API em ${BASE_URL}. Certifique-se de que ela está rodando!`
      );
      throw error;
    }
  });

  it("should create a user successfully (POST /user)", async () => {
    // Generate and store testUser for later password check
    testUser = generateRandomUser();

    const res = await fetch(`${BASE_URL}/user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      body: JSON.stringify(testUser),
    });

    const bodyText = await res.text();
    let body: any;
    try {
      body = JSON.parse(bodyText);
    } catch (e) {
      console.error("Falha ao parsear resposta JSON:", bodyText);
    }

    if (res.status !== 200) {
      console.error("Erro ao criar usuário. Status:", res.status);
      console.error("Res body:", body);
    }

    expect(res.status).toBe(200);
    expect(body.success).toBe(true);
    expect(body.data).toBeDefined();
    expect(body.data.token).toBeDefined();

    console.log("Usuário criado com sucesso. Token capturado.");
    authToken = body.data.token;
  });

  it("should get user profile (GET /user/profile)", async () => {
    const res = await fetch(`${BASE_URL}/user/profile`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${authToken}`,
        "x-api-key": API_KEY,
      },
    });

    const body = (await res.json()) as any;

    expect(res.status).toBe(200);
    expect(body.data.email).toBe(testUser.email);
    expect(body.data.name).toBe(testUser.name);
  });

  it("should update user profile (PUT /user/profile)", async () => {
    const updatePayload = {
      name: "Updated Name",
      bio: "Updated Bio via Test",
    };

    const res = await fetch(`${BASE_URL}/user/profile`, {
      method: "PUT",
      headers: {
        Authorization: `Bearer ${authToken}`,
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      body: JSON.stringify(updatePayload),
    });

    expect(res.status).toBe(200);

    const checkRes = await fetch(`${BASE_URL}/user/profile`, {
      headers: {
        Authorization: `Bearer ${authToken}`,
        "x-api-key": API_KEY,
      },
    });
    const checkBody = (await checkRes.json()) as any;
    expect(checkBody.data.name).toBe(updatePayload.name);
    expect(checkBody.data.bio).toBe(updatePayload.bio);
  });

  it("should get history (GET /user/history)", async () => {
    const res = await fetch(`${BASE_URL}/user/history`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${authToken}`,
        "x-api-key": API_KEY,
      },
    });

    expect(res.status).toBe(200);
    const body = (await res.json()) as any;
    expect(Array.isArray(body.data)).toBe(true);
  });

  it("should get activity stats (GET /user/activity-stats)", async () => {
    const res = await fetch(`${BASE_URL}/user/activity-stats`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${authToken}`,
        "x-api-key": API_KEY,
      },
    });

    expect(res.status).toBe(200);
  });

  it("should change password (POST /user/change-password)", async () => {
    const newPassword = "newpassword456";

    const res = await fetch(`${BASE_URL}/user/change-password`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${authToken}`,
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      body: JSON.stringify({
        currentPassword: testUser.password,
        newPassword: newPassword,
      }),
    });

    expect(res.status).toBe(200);
  });

  it("should update onboarding preferences (PATCH /user/onboarding-preferences)", async () => {
    const res = await fetch(`${BASE_URL}/user/onboarding-preferences`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${authToken}`,
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      body: JSON.stringify({
        difficultyLevel: "ADVANCED",
        interestedLanguages: ["go"],
      }),
    });

    expect(res.status).toBe(200);
  });

  it("should request account deletion (DELETE /user/account)", async () => {
    const res = await fetch(`${BASE_URL}/user/account`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${authToken}`,
        "x-api-key": API_KEY,
      },
    });

    expect(res.status).toBe(200);
  });
});
