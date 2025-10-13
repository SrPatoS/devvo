import { v7 as uuidv7 } from "uuid";
import { environment } from "../environment.ts";
import { LessonModuleModel } from "../modules/lesson-module/lesson-module.schema.ts";
import { PracticeModuleModel } from "../modules/practice-module/practice-module.schema.ts";
import { UnitModuleModel } from "../modules/unit-module/unit-module.schema.ts";

interface GeneratedModule {
  unit: any;
  lesson: any;
  practice: any;
}

async function generateModule(
  previousUnitId: string | null,
  index: number,
  previousUnitTitle: string | null
) {
  const curriculumContext = `
Você é uma especialista em design de currículo de programação. Sua tarefa é gerar um único módulo de aprendizado completo e sequencial para um curso de programação para todas as idades.

O currículo deve ser acessível para iniciantes absolutos, começando com a lógica de programação usando Portugol (pseudocódigo em português). Depois de cobrir os fundamentos (variáveis, tipos de dados, condicionais, loops), o curso deve progredir suavemente para linguagens de programação reais como JavaScript e Python, criando uma base sólida para qualquer pessoa que queira aprender a programar.

Este é o módulo número ${index + 1} na sequência.
${
  previousUnitTitle
    ? `O módulo anterior foi sobre "${previousUnitTitle}".`
    : "Este é o primeiro módulo da trilha, comece com os conceitos mais básicos de lógica de programação usando Portugol."
}

Por favor, gere o próximo módulo lógico nesta sequência. O conteúdo deve ser real, didático e preciso.

A saída deve ser um único objeto JSON válido, sem nenhum outro texto, comentários ou formatação markdown. A estrutura é a seguinte:
`;

  const prompt = `
${curriculumContext}
{
  "unit": {
    "title": "<string real e conciso para o tópico>",
    "icon": "<string, um nome de ícone em PascalCase da biblioteca lucide-react-native que melhor se encaixe no tópico. Ex: 'Code2', 'BrainCircuit', 'Binary', 'GitCommit'>",
    "color": ["<string, código hex para cor inicial do gradiente>", "<string, código hex para cor final do gradiente>"],
    "prerequisiteUnitId": "${previousUnitId ?? null}"
  },
  "lesson": {
    "title": "<string, título real e descritivo da lição>",
    "theoryText": "<string, texto teórico detalhado e didático para iniciantes>",
    "tips": ["<string, dica prática e útil sobre o tópico>"],
    "codeExamples": [
      {
        "title": "<string, título do exemplo de código>",
        "code": "<string, exemplo de código real em Portugol, JS, ou Python que ilustra o conceito>",
        "explanation": "<string, explicação clara e detalhada do código>"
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
        "question": "<string, pergunta clara que testa o conhecimento da lição>",
        "code": "<string|null, trecho de código opcional associado à pergunta>",
        "options": ["<string, opção de resposta 1>", "<string, opção de resposta 2>", "<string, opção de resposta 3>", "<string, opção de resposta 4>"],
        "correctAnswer": <number, índice da resposta correta (0-3)>,
        "explanation": "<string, explicação detalhada do porquê a resposta está correta>",
        "order": <number, ordem da pergunta (ex: 1)>
      }
    ]
  }
}

Retorne apenas o JSON.
`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${environment.geminiApiKey}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
        },
      }),
    }
  );

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`Erro na API do Gemini: ${response.status} ${errorBody}`);
  }

  const data = (await response.json()) as any;
  const jsonText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!jsonText) throw new Error("Nenhum texto retornado pelo Gemini");

  return JSON.parse(jsonText) as GeneratedModule;
}

export async function seedModules(count = 30) {
  let previousUnitId: string | null = null;
  let previousUnitTitle: string | null = null;

  /*console.log("Limpando coleções existentes...");
  await UnitModuleModel.deleteMany();
  await LessonModuleModel.deleteMany();
  await PracticeModuleModel.deleteMany();
  console.log("Coleções limpas com sucesso.");*/

  for (let i = 0; i < count; i++) {
    try {
      console.log(
        `Gerando módulo ${i + 1}/${count}... (Tópico anterior: ${previousUnitTitle ?? "Nenhum"})`
      );
      const generated = await generateModule(
        previousUnitId,
        i,
        previousUnitTitle
      );

      const unit: any = {
        _id: uuidv7(),
        title: generated.unit?.title?.trim() || `Unit ${i + 1}`,
        icon: generated.unit?.icon?.trim() || "Code2",
        color:
          Array.isArray(generated.unit?.color) && generated.unit.color.length
            ? generated.unit.color
            : ["#60A5FA", "#3B82F6"],
        prerequisiteUnitId: previousUnitId,
        order: i + 1,
      };

      const lesson = {
        _id: uuidv7(),
        unitId: unit._id,
        unitTitle: unit.title,
        title: generated.lesson?.title?.trim() || `Lesson ${i + 1}`,
        theoryText:
          generated.lesson?.theoryText?.trim() ||
          "Conteúdo teórico real sobre o tema.",
        tips: Array.isArray(generated.lesson?.tips)
          ? generated.lesson.tips
          : [],
        codeExamples:
          Array.isArray(generated.lesson?.codeExamples) &&
          generated.lesson.codeExamples.length
            ? generated.lesson.codeExamples
            : [
                {
                  title: "Exemplo de Código",
                  code: "console.log('Hello World');",
                  explanation: "Este código imprime 'Hello World' no console.",
                },
              ],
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
        ).map((q: any, idx: number) => ({
          question: q.question?.trim() || `Pergunta ${idx + 1}`,
          code: q.code ?? null,
          options:
            Array.isArray(q.options) && q.options.length >= 2
              ? q.options
              : ["Opção A", "Opção B", "Opção C", "Opção D"],
          correctAnswer:
            typeof q.correctAnswer === "number" ? q.correctAnswer : 0,
          explanation:
            q.explanation?.trim() || "Explicação detalhada da resposta.",
          order: typeof q.order === "number" ? q.order : idx + 1,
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

  console.log("Todos os módulos foram gerados e inseridos no banco!");
}
