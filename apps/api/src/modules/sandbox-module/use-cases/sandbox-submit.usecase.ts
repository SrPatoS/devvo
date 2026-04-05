import { HTTPException } from "hono/http-exception";
import { SandboxChallengeModel } from "../sandbox-challenge.schema.ts";
import { SandboxProgressModel } from "../sandbox-progress.schema.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";

export interface SandboxSubmitInput {
  userId: string;
  challengeId: string;
  code: string;
  language: string;
}

export interface SandboxSubmitOutput {
  success: boolean;
  pointsAwarded: number;
  message: string;
  output?: string;
}

export class SandboxSubmitUseCase {
  async execute(input: SandboxSubmitInput): Promise<SandboxSubmitOutput> {
    const { userId, challengeId, code, language } = input;

    try {
      // 1. Get Challenge
      const challenge = await SandboxChallengeModel.findById(challengeId);
      if (!challenge) {
        throw new HTTPException(404, { message: "Challenge not found" });
      }

      const existingProgress = await SandboxProgressModel.findOne({
        userId,
        challengeId,
      });

      const testCase = challenge.testCases?.[0];
      let passed = false;
      let runOutput = "";

      // Mapping for specific versions to avoid Piston ambiguity
      const versionMap: Record<string, string> = {
        javascript: "18.15.0",
        python: "3.10.0",
        java: "15.0.2",
        c: "10.2.0",
        cpp: "10.2.0",
      };

      const lang = language.toLowerCase();
      const version = versionMap[lang] || "*";

      if (!testCase) {
        // Run code to get output at least
        const payload = {
          language: lang,
          version: version,
          files: [{ content: code }],
        };

        const response = await fetch("https://emkc.org/api/v2/piston/execute", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Piston API Error (${response.status}): ${errorText}`);
        }

        const data = (await response.json()) as any;
        if (!data.run) {
          throw new Error("Invalid response from Piston API: missing 'run' object");
        }

        runOutput = data.run.stdout || data.run.stderr || "";
        passed = true;
      } else {
        // Execute Code with Input
        const payload = {
          language: lang,
          version: version,
          files: [{ content: code }],
          stdin: testCase.input || "",
        };

        const response = await fetch("https://emkc.org/api/v2/piston/execute", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(`Piston API Error (${response.status}): ${errorText}`);
        }

        const data = (await response.json()) as any;
        if (!data.run) {
          throw new Error("Invalid response from Piston API: missing 'run' object");
        }

        // Compare Logic
        const output = data.run.stdout?.trim();
        const stderr = data.run.stderr?.trim();
        runOutput = stderr || output;

        const expected = testCase.expectedOutput?.trim();

        if (output == expected) {
          passed = true;
        } else {
          // Failed
          return {
            success: false,
            pointsAwarded: 0,
            message: `Tests Failed. Expected: ${expected}, Got: ${runOutput}`,
            output: runOutput,
          };
        }
      }

      if (passed) {
        let points = 0;
        if (!existingProgress) {
          points = challenge.points;

          await UserModuleModel.findByIdAndUpdate(userId, {
            $inc: { points: points },
          });

          await SandboxProgressModel.create({
            userId,
            challengeId,
            pointsAwarded: points,
            code,
            language,
          });
        } else {
          await SandboxProgressModel.findByIdAndUpdate(existingProgress._id, {
            code,
            language,
            completedAt: new Date(),
          });
        }

        return {
          success: true,
          pointsAwarded: points,
          message: existingProgress
            ? "Desafio atualizado!"
            : "Desafio completado!",
          output: runOutput,
        };
      }

      return {
        success: false,
        pointsAwarded: 0,
        message: "Execution Failed",
        output: runOutput,
      };
    } catch (error: any) {
      console.error("Sandbox Submit Error:", error);
      if (error instanceof HTTPException) throw error;
      throw new HTTPException(502, {
        message: `Execution service error: ${error.message}`,
      });
    }
  }
}
