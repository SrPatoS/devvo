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

describe("User Module Integration Tests (Create User Only)", () => {
  it("should check if API is running (GET /ping)", async () => {
    console.log(API_KEY);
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

  it("should create a user successfully (POST /)", async () => {
    const testUser = generateRandomUser();

    console.log(
      `Tentando criar usuário em ${BASE_URL}/ com payload:`,
      testUser
    );

    const res = await fetch(`${BASE_URL}/user`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      body: JSON.stringify(testUser),
    });

    // Tenta ler o body mesmo se der erro, pra debug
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

    console.log("Usuário criado com sucesso. Token:", body.data.token);
  });
});
