import { GoogleGenAI } from "@google/genai";
import type { ApiResponse } from "../../../../application/api/application.api.ts";
import { environment } from "../../../../environment.ts";
import { LessonModuleModel } from "../../../lesson-module/lesson-module.schema.ts";
import { PracticeModuleModel } from "../../../practice-module/practice-module.schema.ts";
import { UnitModuleModel } from "../../../unit-module/unit-module.schema.ts";

export interface ValidateAIResponse {
  isValid: boolean;
  checked: boolean;
  score: number; // 0-10
  feedback: string;
  recommendations: string[];
}

export class AdminUnitModuleValidateAIUseCase {
  async handle(unitId: string, useOllama: boolean = false): Promise<ApiResponse<ValidateAIResponse>> {
    const unit = await UnitModuleModel.findById(unitId);
    if (!unit) throw new Error("Unidade não encontrada.");

    const lesson = await LessonModuleModel.findOne({ unitId: unit._id });
    const practice = lesson ? await PracticeModuleModel.findOne({ lessonId: lesson._id }) : null;

    if (!practice || !practice.questions || practice.questions.length === 0) {
      return {
        message: "A unidade precisa ter pelo menos um exercício prático (quiz) para ser validada.",
        success: false,
        data: { isValid: false, checked: false, score: 0, feedback: "Exercícios ausentes.", recommendations: ["Crie as questões da prática antes de validar."] }
      };
    }

    const review = useOllama 
        ? await this.invokeOllamaReview(unit, lesson, practice)
        : await this.invokeGeminiReview(unit, lesson, practice);

    let updatedChecked = unit.checked || false;
    if (review.isValid && review.score >= 8) {
       unit.checked = true;
       await unit.save();
       updatedChecked = true;
    }

    return {
      message: review.isValid ? "Conteúdo validado com sucesso pela IA!" : "A IA encontrou pontos de melhoria no conteúdo.",
      success: true,
      data: {
         ...review,
         checked: updatedChecked
      }
    };
  }

  private buildPrompt(unit: any, lesson: any, practice: any): string {
    const context = `
Você é uma inteligência artificial especialista em revisão de conteúdo educacional e quizzes de programação.
Analise a PRÁTICA (Exercício) fornecida abaixo e realize uma revisão completa focada em três pilares:

1. **QUALIDADE LINGUÍSTICA (PORTUGUÊS):**
   - Verifique erros de gramática, concordância, ortografia e pontuação.
   - Analise se o tom é profissional e educativo.
   - Identifique "typos" (erros de digitação) no enunciado e nas alternativas.

2. **LÓGICA E SINTAXE DE CÓDIGO:**
   - Verifique se o código exibido está correto para a linguagem ${unit.language}.
   - Analise se o enunciado faz sentido lógico com o código apresentado.

3. **CONSISTÊNCIA DO QUIZ:**
   - Verifique se o índice "correctAnswer" realmente aponta para a alternativa correta.
   - Certifique-se de que as alternativas ("options") não sejam ambíguas.

--- DADOS DO QUESTIONÁRIO ---
Unidade: ${unit.title} (${unit.language})
Título da Prática: ${practice ? practice.title : "Nenhuma"}
Questões: ${JSON.stringify(practice ? practice.questions : [])}

A saída deve ser EXCLUSIVAMENTE um único objeto JSON válido em português.
`;

    return `
${context}
{
  "isValid": <boolean, true se o conteúdo estiver 100% correto linguisticamente e tecnicamente>,
  "score": <number, pontuação de 0 a 10>,
  "feedback": "<string, resumo analítico da revisão em português>",
  "recommendations": ["<string, erro específico de português ou lógica encontrado>", "<string, sugestão de correção específica>"]
}
`;
  }

  private async invokeOllamaReview(unit: any, lesson: any, practice: any): Promise<Omit<ValidateAIResponse, 'checked'>> {
    const prompt = this.buildPrompt(unit, lesson, practice);

    try {
      const response = await fetch(`${environment.ollamaUrl}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: environment.ollamaModel,
          prompt: prompt,
          format: "json",
          stream: false,
        }),
      });

      if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        throw new Error(`Ollama retornou erro ${response.status}: ${JSON.stringify(errorBody)}`);
      }

      const result = await response.json() as any;
      const jsonStr = result.response;
      return JSON.parse(jsonStr);
    } catch (error: any) {
      throw new Error(`Erro ao invocar Ollama: ${error.message}`);
    }
  }

  private async invokeGeminiReview(unit: any, lesson: any, practice: any): Promise<Omit<ValidateAIResponse, 'checked'>> {
    const prompt = this.buildPrompt(unit, lesson, practice);

    if (!environment.geminiApiKey) {
        throw new Error("A chave do Gemini (geminiApiKey) não está configurada.");
    }

    const googleAI = new GoogleGenAI({ apiKey: environment.geminiApiKey });

    const response = await googleAI.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Nenhum texto retornado pelo Gemini");

    return JSON.parse(jsonText);
  }
}
