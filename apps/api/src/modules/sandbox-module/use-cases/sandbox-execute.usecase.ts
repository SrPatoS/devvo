import { HTTPException } from "hono/http-exception";

export interface SandboxExecuteInput {
  language: string;
  code: string;
}

export interface SandboxExecuteOutput {
  stdout: string;
  stderr: string;
  code: number;
}

export class SandboxExecuteUseCase {
  async execute(input: SandboxExecuteInput): Promise<SandboxExecuteOutput> {
    const { language, code } = input;

    // Mapeamento simples de linguagens caso precise (o frontend já manda mastigado, mas bom garantir)
    // A Piston aceita "javascript", "python", "java", "c", "cpp", "go", "rust", etc.

    // Normalizar a linguagem se vier vazia
    const lang = language?.toLowerCase() || "javascript";

    const versionMap: Record<string, string> = {
      javascript: "18.15.0",
      python: "3.10.0",
      java: "15.0.2",
      c: "10.2.0",
      cpp: "10.2.0",
    };

    const version = versionMap[lang] || "*";

    const payload = {
      language: lang,
      version: version,
      files: [
        {
          content: code,
        },
      ],
    };

    try {
      const response = await fetch("https://emkc.org/api/v2/piston/execute", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Piston API Error: ${response.statusText}`);
      }

      const data = (await response.json()) as any;

      return {
        stdout: data.run.stdout,
        stderr: data.run.stderr,
        code: data.run.code,
      };

    } catch (error: any) {
      console.error("Sandbox Execution Error:", error);
      throw new HTTPException(502, { message: "Failed to execute code in sandbox environment." });
    }
  }
}
