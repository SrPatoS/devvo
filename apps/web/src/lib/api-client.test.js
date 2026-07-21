import { describe, expect, it } from "vitest";

import { getApiErrorMessage } from "./api-client";

describe("getApiErrorMessage", () => {
  it("prioritizes the backend message", () => {
    expect(getApiErrorMessage({ response: { data: { message: "Credenciais inválidas" } } })).toBe("Credenciais inválidas");
  });

  it("uses a safe fallback for network errors", () => {
    expect(getApiErrorMessage(undefined, "Falha de conexão")).toBe("Falha de conexão");
  });
});
