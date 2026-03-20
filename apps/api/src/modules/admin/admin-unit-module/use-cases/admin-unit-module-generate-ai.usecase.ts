import { GoogleGenAI } from "@google/genai";
import { v7 as uuidv7 } from "uuid";
import type { ApiResponse } from "../../../../application/api/application.api.ts";
import { environment } from "../../../../environment.ts";
import { LanguageModuleModel } from "../../../language-module/language-module.schema.ts";
import { LessonModuleModel } from "../../../lesson-module/lesson-module.schema.ts";
import { PracticeModuleModel } from "../../../practice-module/practice-module.schema.ts";
import { UnitModuleModel, type UnitModule } from "../../../unit-module/unit-module.schema.ts";

export interface GenerateAIRequest {
  difficultyLevel: "BEGINNER" | "INTERMEDIATE" | "ADVANCED";
  languageId: string;
  topic?: string; // Optional user topic guide
  prerequisiteUnitId?: string | null;
}

export class AdminUnitModuleGenerateAIUseCase {
  async handle(data: GenerateAIRequest): Promise<ApiResponse<UnitModule>> {
    const languageDoc = await LanguageModuleModel.findById(data.languageId);
    if (!languageDoc) {
      throw new Error("Idioma não encontrado.");
    }

    let previousUnitTitle: string | null = null;
    if (data.prerequisiteUnitId) {
      const prev = await UnitModuleModel.findById(data.prerequisiteUnitId);
      if (prev) previousUnitTitle = prev.title;
    }

    // AI Generation
    const generated = await this.generateModule(
      previousUnitTitle,
      data.difficultyLevel,
      languageDoc.name,
      data.topic
    );

    const unitId = uuidv7();
    const lessonId = uuidv7();

    // 1. Create Unit
    const existingCount = await UnitModuleModel.countDocuments({
      difficultyLevel: data.difficultyLevel,
      languageId: data.languageId,
    });

    const colorPalette = ["#1CB0F6", "#58CC02", "#FF9600", "#CE82FF", "#FF4B4B"];

    const unit = new UnitModuleModel({
      _id: unitId,
      title: generated.unit?.title?.trim() || "Nova Unidade AI",
      icon: generated.unit?.icon?.trim() || "Code2",
      color: colorPalette[existingCount % colorPalette.length],
      description: generated.unit?.description?.trim() || "Descrição gerada por IA",
      order: existingCount + 1,
      difficultyLevel: data.difficultyLevel,
      language: languageDoc.name,
      languageId: languageDoc._id,
      prerequisiteUnitId: data.prerequisiteUnitId || null,
      isActive: true,
      isDeleted: false,
    });

    await unit.save();

    // 2. Create Lesson
    const lesson = new LessonModuleModel({
      _id: lessonId,
      unitId: unitId,
      unitTitle: unit.title,
      title: generated.lesson?.title?.trim() || "Lição AI",
      content: generated.lesson?.content || [{ type: "paragraph", content: "Teoria em breve." }],
      tips: generated.lesson?.tips || [],
      codeExamples: generated.lesson?.codeExamples || [],
      externalResources: generated.lesson?.externalResources || [],
      practiceText: generated.lesson?.practiceText?.trim() || "Exercite o que aprendeu.",
      practiceXP: generated.lesson?.practiceXP ?? 10,
      practiceExercises: generated.lesson?.practiceExercises ?? 3,
    });

    await lesson.save();

    // 3. Create Practice
    const questions = (generated.practice?.questions || []).map((q: any, idx: number) => {
      let correctAnswer = q.correctAnswer;
      let options = q.options;

      if (q.type === "TRUE_FALSE") {
        options = ["Verdadeiro", "Falso"];
        if (typeof correctAnswer === "boolean") correctAnswer = correctAnswer ? 0 : 1;
        else if (typeof correctAnswer === "string") {
          correctAnswer = correctAnswer.toLowerCase() === "true" || correctAnswer.toLowerCase() === "verdadeiro" ? 0 : 1;
        }
      }

      return {
        type: q.type || "MULTIPLE_CHOICE",
        question: q.question?.trim() || `Pergunta ${idx + 1}`,
        code: q.code ?? null,
        options: Array.isArray(options) ? options : [],
        correctAnswer: correctAnswer,
        explanation: q.explanation?.trim() || "Resposta correta.",
        order: q.order ?? idx + 1,
      };
    });

    const practice = new PracticeModuleModel({
      _id: uuidv7(),
      lessonId: lessonId,
      title: generated.practice?.title?.trim() || "Exercício AI",
      questions,
      achievements: (generated.practice?.achievements || []).map((a: any) => ({
        name: a.name?.trim() || "Conquista",
        icon: a.icon?.trim() || "Trophy",
      })),
    });

    await practice.save();

    return {
      message: "Unidade gerada com Inteligência Artificial e salva com sucesso!",
      success: true,
      data: unit.toObject(),
    };
  }

  private async generateModule(
    previousUnitTitle: string | null,
    difficulty: string,
    language: string,
    topic?: string
  ) {
    const curriculumContext = `
Você é uma especialista em design de currículo de programação. Sua tarefa é gerar um único módulo de aprendizado completo e sequencial para um curso de programação.

Contexto do Curso:
- Linguagem: ${language}
- Nível de Dificuldade: ${difficulty}

${difficulty === "BEGINNER"
        ? "O conteúdo deve ser muito acessível, focado em fundamentos e lógica básica."
        : difficulty === "INTERMEDIATE"
          ? "O conteúdo deve assumir conhecimento básico e focar em estruturas mais complexas e boas práticas."
          : "O conteúdo deve ser avançado, cobrindo tópicos profundos, otimização e arquitetura."
      }

${topic ? `O usuário solicitou explicitamente que o conteúdo seja sobre: "${topic}". Foque neste assunto.` : ""}
${previousUnitTitle && !topic ? `O módulo anterior foi sobre "${previousUnitTitle}". Gere o próximo módulo lógico sequencial.` : ""}

**REGRAS OBRIGATÓRIAS DE FORMATAÇÃO DO CONTEÚDO:**
O conteúdo da lição ('lesson.content' e 'codeExamples.explanation') deve ser um array de blocos. Cada bloco é um objeto com "type" e "content".
Tipos de bloco permitidos:
- \`{"type": "heading", "level": 2, "content": "Seu Título"}\`
- \`{"type": "paragraph", "content": "Seu texto"}\`
- \`{"type": "code", "content": "seu trecho de código aqui"}\`
- \`{"type": "list", "content": ["Item 1", "Item 2"]}\`

A saída deve ser um único objeto JSON válido, sem nenhum outro texto ou comentários.
`;

    const prompt = `
${curriculumContext}
{
  "unit": {
    "title": "<string real e conciso para o tópico>",
    "icon": "<string, um nome de ícone em PascalCase da biblioteca lucide-react-native que melhor se encaixe. Ex: 'Code2', 'BrainCircuit', 'Binary'>",
    "description": "<string, breve descrição do módulo com duas ou três palavras>"
  },
  "lesson": {
    "title": "<string, título real e descritivo da lição>",
    "content": [
      {
        "type": "paragraph",
        "content": "<string, parágrafo introdutório detalhado e didático>"
      }
    ],
    "tips": ["<string, dica prática e útil sobre o tópico>"],
    "codeExamples": [
      {
        "title": "<string, título do exemplo>",
        "code": "<string, exemplo de código real em ${language}>",
        "explanation": [
           { "type": "paragraph", "content": "<string, explicação do código>" }
        ]
      }
    ],
    "externalResources": [],
    "practiceText": "<string, incentivo>",
    "practiceXP": 10,
    "practiceExercises": 3
  },
  "practice": {
    "title": "<string, título do exercício prático>",
    "questions": [
      {
        "type": "MULTIPLE_CHOICE",
        "question": "<string, pergunta>",
        "options": ["<string>", "<string>"],
        "correctAnswer": 0,
        "explanation": "<string>",
        "order": 1
      }
    ],
    "achievements": []
  }
}
Retorne apenas o JSON.
`;

    if (!environment.geminiApiKey) {
        throw new Error("A chave do Gemini (geminiApiKey) não está configurada no environment.");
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
