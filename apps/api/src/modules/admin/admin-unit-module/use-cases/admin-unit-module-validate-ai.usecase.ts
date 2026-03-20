import { GoogleGenAI } from "@google/genai";
import type { ApiResponse } from "../../../../application/api/application.api.ts";
import { environment } from "../../../../environment.ts";
import { LessonModuleModel } from "../../../lesson-module/lesson-module.schema.ts";
import { PracticeModuleModel } from "../../../practice-module/practice-module.schema.ts";
import { UnitModuleModel, type UnitModule } from "../../../unit-module/unit-module.schema.ts";

export interface ValidateAIResponse {
  isValid: boolean;
  checked: boolean;
  score: number; // 0-10
  feedback: string;
  recommendations: string[];
}

export class AdminUnitModuleValidateAIUseCase {
  async handle(unitId: string): Promise<ApiResponse<ValidateAIResponse>> {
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

    const review = await this.invokeGeminiReview(unit, lesson, practice);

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

  private async invokeGeminiReview(unit: any, lesson: any, practice: any): Promise<Omit<ValidateAIResponse, 'checked'>> {
    const context = `
Você é uma inteligência artificial especialista em revisão de questionários e quizzes de programação.
Analise a PRÁTICA (Exercício) fornecida abaixo e verifique se as questões fazem sentido lógico, se o conteúdo das alternativas está correto e se o índice "correctAnswer" corresponde à resposta certa entre as "options".

--- DADOS DO QUESTIONÁRIO ---
Unidade: ${unit.title} (${unit.language})
Título da Prática: ${practice ? practice.title : "Nenhuma"}
Questões: ${JSON.stringify(practice ? practice.questions : [])}

**FOCO DA ANÁLISE:**
- As alternativas ("options") são coerentes com a pergunta?
- O "correctAnswer" (índice da alternativa correta) de fato aponta para a opção certa?
- O código ou trecho exibido na questão está correto em termos de lógica e sintaxe para ${unit.language}?

**NÃO avalie o conteúdo da lição teórica**, o seu escopo é EXCLUSIVO para as Questões/Quizzes da Prática.
A saída deve ser EXCLUSIVAMENTE um único objeto JSON válido.
`;

    const prompt = `
${context}
{
  "isValid": <boolean, true se as questões estiverem consistentes e sem erros lógicos ou de mapeamento de resposta>,
  "score": <number, pontuação de 0 a 10>,
  "feedback": "<string, resumo analítico focado apenas nas questões em português>",
  "recommendations": ["<string, erro exato encontrado na questão X>", "<string, sugestão de ajuste para resposta correta>"]
}
`;

    if (!environment.geminiApiKey) {
        throw new Error("A chave do Gemini (geminiApiKey) não está configurada.");
    }

    const googleAI = new GoogleGenAI({ apiKey: environment.geminiApiKey });

    const response = await googleAI.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Nenhum texto retornado pelo Gemini");

    return JSON.parse(jsonText);
  }
}
