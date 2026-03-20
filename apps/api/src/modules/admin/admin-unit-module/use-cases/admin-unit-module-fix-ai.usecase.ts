import { GoogleGenAI } from "@google/genai";
import type { ApiResponse } from "../../../../application/api/application.api.ts";
import { environment } from "../../../../environment.ts";
import { LessonModuleModel } from "../../../lesson-module/lesson-module.schema.ts";
import { PracticeModuleModel } from "../../../practice-module/practice-module.schema.ts";
import { UnitModuleModel } from "../../../unit-module/unit-module.schema.ts";

export class AdminUnitModuleFixAIUseCase {
  async handle(unitId: string, feedback: string, recommendations: string[]): Promise<ApiResponse<any>> {
    const unit = await UnitModuleModel.findById(unitId);
    if (!unit) throw new Error("Unidade não encontrada.");

    const lesson = await LessonModuleModel.findOne({ unitId: unit._id });
    const practice = lesson ? await PracticeModuleModel.findOne({ lessonId: lesson._id }) : null;

    if (!practice) {
       throw new Error("Não há exercícios para corrigir nesta unidade.");
    }

    const fixedQuestions = await this.invokeGeminiFix(unit, practice, feedback, recommendations);

    // Map order if missing to avoid validation failures
    const mappedQuestions = fixedQuestions.map((q: any, index: number) => ({
      ...q,
      order: q.order || index + 1
    }));

    practice.questions = mappedQuestions;
    await practice.save();

    unit.checked = true;
    await unit.save();

    return {
      message: "Exercícios corrigidos e validados com sucesso pela IA!",
      success: true,
      data: fixedQuestions
    };
  }

  private async invokeGeminiFix(unit: any, practice: any, feedback: string, recommendations: string[]): Promise<any[]> {
    const prompt = `
Você é uma inteligência artificial especialista em correção de material didático de programação.
Um revisor de IA reportou erros nos exercícios abaixo. Sua tarefa é REESCREVER as questões corrigindo estritamente os erros apontados, mantendo o formato original.

--- ERROS APONTADOS PELO REVISOR ---
Análise: ${feedback}
Recomendações: ${JSON.stringify(recommendations)}

--- DADOS ATUAIS DA PRÁTICA ---
Linguagem: ${unit.language}
Questões originais: ${JSON.stringify(practice.questions)}

**SUA TAREFA:**
- Retorne a lista de questões CORRIGIDA.
- Se a recomendação apontava que o "correctAnswer" estava errado num determinado exercício, corrija para o valor certo e coerente.
- Se havia bug de digitação ou sintaxe, conserte-os.

A saída deve ser EXCLUSIVAMENTE um Array de objetos JSON (sem chaves envelopando), no seguinte formato:
[
  {
    "question": "texto",
    "options": ["a", "b", "c"],
    "correctAnswer": 0,
    "explanation": "explicação"
  }
]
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
