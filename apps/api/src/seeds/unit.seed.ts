import { GoogleGenAI } from "@google/genai";
import { v7 as uuidv7 } from "uuid";
import { environment } from "../environment.ts";
import { LanguageModuleModel } from "../modules/language-module/language-module.schema.ts";
import {
  LessonModuleModel,
} from "../modules/lesson-module/lesson-module.schema.ts";

export type ContentBlock = {
  type: "heading" | "paragraph" | "code" | "list";
  content: string | string[];
  level?: number;
};
import { PracticeModuleModel } from "../modules/practice-module/practice-module.schema.ts";
import { UnitModuleModel } from "../modules/unit-module/unit-module.schema.ts";
import { languageSeed } from "./language.seed.ts";

interface GeneratedModule {
  unit: {
    title: string;
    icon: string;
    description: string;
  };
  lesson: {
    title: string;
    content: ContentBlock[];
    tips: string[];
    codeExamples: {
      title: string;
      code: string;
      explanation: ContentBlock[];
    }[];
    externalResources: {
      title: string;
      description: string;
      url: string;
      icon: string;
    }[];
    practiceText: string;
    practiceXP: number;
    practiceExercises: number;
  };
  practice: {
    title: string;
    questions: {
      type: "MULTIPLE_CHOICE" | "FILL_IN_THE_BLANK" | "TRUE_FALSE";
      question: string;
      code?: string | null;
      options?: string[];
      correctAnswer: number | string | boolean;
      explanation: string;
      order: number;
    }[];
    achievements: {
      name: string;
      icon: string;
    }[];
  };
}

const colorPalette = ["#1CB0F6", "#58CC02", "#FF9600", "#CE82FF", "#FF4B4B"];

async function generateModule(
  previousUnitId: string | null,
  index: number,
  previousUnitTitle: string | null,
  difficulty: string,
  language: string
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

Este é o módulo número ${index + 1} desta trilha.
${previousUnitTitle
      ? `O módulo anterior foi sobre "${previousUnitTitle}".`
      : "Este é o primeiro módulo desta trilha. Comece com os conceitos introdutórios apropriados para este nível e linguagem."
    }

Por favor, gere o próximo módulo lógico nesta sequência. O conteúdo deve ser real, didático e preciso para a linguagem ${language}.

**REGRAS OBRIGATÓRIAS DE FORMATAÇÃO DO CONTEÚDO:**
O conteúdo da lição ('lesson.content' e 'codeExamples.explanation') deve ser um array de blocos. Cada bloco é um objeto com "type" e "content".
Tipos de bloco permitidos:
- \`{"type": "heading", "level": 2, "content": "Seu Título"}\` (level pode ser 1, 2, ou 3)
- \`{"type": "paragraph", "content": "Seu texto de parágrafo."}\`
- \`{"type": "code", "content": "seu trecho de código aqui"}\`
- \`{"type": "list", "content": ["Item 1 da lista", "Item 2 da lista"]}\`

A saída deve ser um único objeto JSON válido, sem nenhum outro texto ou comentários. A estrutura é a seguinte:
`;

  const prompt = `
${curriculumContext}
{
  "unit": {
    "title": "<string real e conciso para o tópico>",
    "icon": "<string, um nome de ícone em PascalCase da biblioteca lucide-react-native que melhor se encaixe. Ex: 'Code2', 'BrainCircuit', 'Binary'>",
    "description:" "<string, breve descrição do módulo com duas ou três paralavras ex: Variáveis e tipos>"
  },
  "lesson": {
    "title": "<string, título real e descritivo da lição>",
    "content": [
      {
        "type": "paragraph",
        "content": "<string, parágrafo introdutório detalhado e didático>"
      },
      {
        "type": "heading",
        "level": 2,
        "content": "<string, um subtítulo relevante>"
      },
      {
        "type": "list",
        "content": ["<string, primeiro item da lista>", "<string, segundo item>"]
      }
    ],
    "tips": ["<string, dica prática e útil sobre o tópico>"],
    "codeExamples": [
      {
        "title": "<string, título do exemplo de código>",
        "code": "<string, exemplo de código real em ${language}>",
        "explanation": [
           { "type": "paragraph", "content": "<string, explicação clara do código>" }
        ]
      }
    ],
    "externalResources": [
      {
        "title": "<string, título do recurso. Ex: 'MDN Docs - Variáveis'>",
        "description": "<string, breve descrição do que é o recurso>",
        "url": "<string, URL válida completa.>",
        "icon": "<string, emoji relevante. Ex: '📚', '📖', '💡'>"
      }
    ],
    "practiceText": "<string, texto de chamada para a prática, incentivando o aluno>",
    "practiceXP": 10,
    "practiceExercises": 3
  },
  "practice": {
    "title": "<string, título do exercício prático>",
    "questions": [
      {
        "type": "<string, um dos seguintes: 'MULTIPLE_CHOICE', 'FILL_IN_THE_BLANK', 'TRUE_FALSE'>",
        "question": "<string, pergunta clara que testa o conhecimento>",
        "code": "<string|null, trecho de código opcional em ${language}>",
        "options": ["<string>", "<string>", "<string>", "<string>"],
        "correctAnswer": <number|string, índice (0-3) para MULTIPLE_CHOICE, boolean para TRUE_FALSE ou string exata para FILL_IN_THE_BLANK>,
        "explanation": "<string, explicação detalhada do porquê a resposta está correta>",
        "order": 1
      }
    ],
    "achievements": [
    {
    "name": "<string, nome da conquista por completar o exercício>",
    "icon": "<string, nome do ícone em PascalCase da biblioteca lucide-react-native>"
    }]
  }
}

Retorne apenas o JSON.
`;

  const googleAI = new GoogleGenAI({ apiKey: environment.geminiApiKey });

  const response = await googleAI.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    },
  });

  const jsonText = response.text;
  if (!jsonText) throw new Error("Nenhum texto retornado pelo Gemini");

  return JSON.parse(jsonText) as GeneratedModule;
}

export async function seedModules(modulesPerTrack = 3) {
  console.log("Desativando unidades existentes...");
  await UnitModuleModel.updateMany({}, { isActive: false });
  // await LessonModuleModel.deleteMany(); // Keeping lessons for now
  // await PracticeModuleModel.deleteMany(); // Keeping practices for now
  console.log("Unidades existentes desativadas.");

  console.log("Ensuring languages exist...");
  await languageSeed();
  console.log("Languages ensured.");

  const tracks = [
    { difficulty: "BEGINNER", language: "JavaScript" },
    { difficulty: "INTERMEDIATE", language: "JavaScript" },
    { difficulty: "ADVANCED", language: "JavaScript" },
  ];

  for (const track of tracks) {
    let previousUnitId: string | null = null;
    let previousUnitTitle: string | null = null;

    console.log(
      `\n--- Iniciando trilha: ${track.language} (${track.difficulty}) ---`
    );

    const languageDoc = await LanguageModuleModel.findOne({
      name: track.language,
    });
    if (!languageDoc) {
      console.error(`Language ${track.language} not found! Skipping track.`);
      continue;
    }

    for (let i = 0; i < modulesPerTrack; i++) {
      try {
        console.log(
          `Gerando módulo ${i + 1}/${modulesPerTrack} para ${track.language} ${track.difficulty
          }...`
        );
        const generated = await generateModule(
          previousUnitId,
          i,
          previousUnitTitle,
          track.difficulty,
          track.language
        );

        const unit: any = {
          _id: uuidv7(),
          title: generated.unit?.title?.trim() || `Unit ${i + 1}`,
          icon: generated.unit?.icon?.trim() || "Code2",
          color: colorPalette[i % colorPalette.length],
          prerequisiteUnitId: previousUnitId,
          description:
            generated.unit?.description?.trim() ||
            "Descrição do módulo em breve.",
          order: i + 1,
          difficultyLevel: track.difficulty,
          language: track.language,
          languageId: languageDoc._id,
          isActive: true,
        };

        const defaultContent: ContentBlock[] = [
          {
            type: "paragraph",
            content: "Conteúdo teórico em breve.",
          },
        ];

        const lesson = {
          _id: uuidv7(),
          unitId: unit._id,
          unitTitle: unit.title,
          title: generated.lesson?.title?.trim() || `Lesson ${i + 1}`,
          content:
            Array.isArray(generated.lesson?.content) &&
              generated.lesson.content.length > 0
              ? generated.lesson.content
              : defaultContent,
          tips: Array.isArray(generated.lesson?.tips)
            ? generated.lesson.tips
            : [],
          codeExamples:
            Array.isArray(generated.lesson?.codeExamples) &&
              generated.lesson.codeExamples.length
              ? generated.lesson.codeExamples
              : [],
          externalResources: Array.isArray(generated.lesson?.externalResources)
            ? generated.lesson.externalResources
            : [],
          practiceText:
            generated.lesson?.practiceText?.trim() ||
            "Agora, pratique o que você aprendeu.",
          practiceXP: generated.lesson?.practiceXP ?? 10,
          practiceExercises: generated.lesson?.practiceExercises ?? 3,
        };

        const practice = {
          _id: uuidv7(),
          lessonId: lesson._id,
          title: generated.practice?.title?.trim() || `Practice ${i + 1}`,
          questions: (Array.isArray(generated.practice?.questions)
            ? generated.practice.questions
            : []
          ).map((q: any, idx: number) => {
            let correctAnswer = q.correctAnswer;
            let options = q.options;

            // Normalize True/False
            if (q.type === "TRUE_FALSE") {
              options = ["Verdadeiro", "Falso"];
              // If AI returns boolean true/false or 0/1, map to index
              if (typeof correctAnswer === "boolean") {
                correctAnswer = correctAnswer ? 0 : 1;
              } else if (typeof correctAnswer === "string") {
                correctAnswer =
                  correctAnswer.toLowerCase() === "true" ||
                    correctAnswer.toLowerCase() === "verdadeiro"
                    ? 0
                    : 1;
              }
            }

            return {
              type: q.type || "MULTIPLE_CHOICE",
              question: q.question?.trim() || `Pergunta ${idx + 1}`,
              code: q.code ?? null,
              options: Array.isArray(options) ? options : [],
              correctAnswer: correctAnswer,
              explanation:
                q.explanation?.trim() || "Explicação detalhada da resposta.",
              order: typeof q.order === "number" ? q.order : idx + 1,
            };
          }),
          achievements: (Array.isArray(generated.practice?.achievements)
            ? generated.practice.achievements
            : []
          ).map((a: any, idx: number) => ({
            name: a.name?.trim() || `Conquista ${idx + 1}`,
            icon: a.icon?.trim() || "Trophy",
          })),
        };

        await UnitModuleModel.create(unit);
        await LessonModuleModel.create(lesson);
        await PracticeModuleModel.create(practice);

        previousUnitId = unit._id;
        previousUnitTitle = unit.title;

        console.log(`Módulo "${unit.title}" criado com sucesso!`);
      } catch (error) {
        console.error(`Falha ao gerar o módulo ${i + 1}:`, error);
        console.log("Tentando novamente em 5 segundos...");
        await new Promise((res) => setTimeout(res, 5000));
        i--;
      }
    }
  }

  console.log("Todos os módulos foram gerados e inseridos no banco!");
}
