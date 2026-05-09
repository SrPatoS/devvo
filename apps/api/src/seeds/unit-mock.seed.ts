import { v7 as uuidv7 } from "uuid";
import { LanguageModuleModel } from "../modules/language-module/language-module.schema.ts";
import {
  LessonModuleModel,
} from "../modules/lesson-module/lesson-module.schema.ts";

export type ContentBlock = {
  type: "heading" | "paragraph" | "code" | "list";
  content: string | string[];
  level?: number;
};
import { PracticeModuleModel, QuestionType } from "../modules/practice-module/practice-module.schema.ts";
import { UnitModuleModel } from "../modules/unit-module/unit-module.schema.ts";
import { languageSeed } from "./language.seed.ts";

const colorPalette = ["#1CB0F6", "#58CC02", "#FF9600", "#CE82FF", "#FF4B4B"];

export async function seedMockModules() {
  console.log("🌱 Starting mock unit seed...");

  console.log("Ensuring languages exist...");
  await languageSeed();
  
  const languageDoc = await LanguageModuleModel.findOne({ name: "JavaScript" });
  if (!languageDoc) {
    throw new Error("JavaScript language not found");
  }

  console.log("Cleaning existing units...");
  await UnitModuleModel.deleteMany({});
  await LessonModuleModel.deleteMany({});
  await PracticeModuleModel.deleteMany({});

  const mockData = [
    {
      unit: {
        title: "Introdução ao JavaScript",
        icon: "FileCode",
        description: "Fundamentos básicos da linguagem",
        difficultyLevel: "BEGINNER",
      },
      lesson: {
        title: "Variáveis e Tipos",
        content: [
          { type: "paragraph", content: "JavaScript é uma linguagem dinâmica e flexível." },
          { type: "heading", level: 2, content: "O que são variáveis?" },
          { type: "paragraph", content: "Variáveis são containers para armazenar dados." },
          { type: "list", content: ["let - variáveis que podem mudar", "const - valores constantes", "var - o jeito antigo"] }
        ],
        tips: ["Sempre use const por padrão e let quando precisar mudar o valor."],
        codeExamples: [
          {
            title: "Declarando variáveis",
            code: "const nome = 'Devvo';\nlet idade = 25;",
            explanation: [{ type: "paragraph", content: "Aqui declaramos uma constante e uma variável mutável." }]
          }
        ],
        externalResources: [
          { title: "MDN - Variáveis", description: "Documentação oficial", url: "https://developer.mozilla.org", icon: "📚" }
        ],
        practiceText: "Vamos testar o que você aprendeu?",
        practiceXP: 20,
        practiceExercises: 3
      },
      practice: {
        title: "Praticando Variáveis",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual palavra-chave usamos para variáveis que NÃO mudam?",
            options: ["let", "const", "var", "change"],
            correctAnswer: 1,
            explanation: "const é usado para constantes.",
            order: 1
          },
          {
            type: QuestionType.TRUE_FALSE,
            question: "JavaScript é uma linguagem de tipagem estática.",
            correctAnswer: 1, // False
            explanation: "JavaScript é dinamicamente tipado.",
            order: 2
          }
        ],
        achievements: [{ name: "Iniciante JS", icon: "Trophy" }]
      }
    },
    {
      unit: {
        title: "Estruturas de Controle",
        icon: "GitBranch",
        description: "Tomada de decisão e loops",
        difficultyLevel: "BEGINNER",
      },
      lesson: {
        title: "Condicionais e Loops",
        content: [
          { type: "paragraph", content: "Condicionais permitem que seu código tome decisões, e loops permitem repetir tarefas." },
          { type: "heading", level: 2, content: "O loop For" },
          { type: "paragraph", content: "O loop for é usado quando você sabe quantas vezes quer repetir algo." },
          { type: "code", content: "for (let i = 0; i < 5; i++) {\n  console.log(i);\n}" }
        ],
        tips: ["Mantenha suas condições simples e legíveis."],
        codeExamples: [],
        externalResources: [],
        practiceText: "Pronto para os desafios?",
        practiceXP: 25,
        practiceExercises: 2
      },
      practice: {
        title: "Desafio de Estruturas",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual operador completa o loop para imprimir de 0 a 4?",
            code: "for (let i = 0; i ___ 5; i++) { ... }",
            options: ["<", ">", "==", "<="],
            correctAnswer: 0,
            explanation: "O operador < garante que o loop pare antes de chegar a 5.",
            order: 1
          },
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Como verificamos se uma condição é verdadeira?",
            options: ["if", "for", "while", "do"],
            correctAnswer: 0,
            explanation: "Usamos if para checar condições.",
            order: 2
          }
        ],
        achievements: [{ name: "Mestre dos Fluxos", icon: "GitBranch" }]
      }
    },
    {
      unit: {
        title: "Funções e Escopo",
        icon: "FunctionSquare",
        description: "Organizando lógica em blocos",
        difficultyLevel: "INTERMEDIATE",
      },
      lesson: {
        title: "Arrow Functions",
        content: [
          { type: "paragraph", content: "Arrow functions são uma forma concisa de escrever funções em JS moderno." }
        ],
        tips: ["Arrow functions não possuem seu próprio 'this'."],
        codeExamples: [
          {
            title: "Exemplo de Arrow Function",
            code: "const soma = (a, b) => a + b;",
            explanation: [{ type: "paragraph", content: "Uma função simples que soma dois números." }]
          }
        ],
        externalResources: [],
        practiceText: "Vamos programar algumas funções?",
        practiceXP: 30,
        practiceExercises: 2
      },
      practice: {
        title: "Prática de Funções",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual o símbolo usado em arrow functions?",
            options: ["->", "=>", ">>", "->>"],
            correctAnswer: 1,
            explanation: "Usamos => (fat arrow) para definir arrow functions.",
            order: 1
          }
        ],
        achievements: [{ name: "Mestre das Funções", icon: "Zap" }]
      }
    },
    {
      unit: {
        title: "Assincronismo",
        icon: "Clock",
        description: "Trabalhando com Promises e Async/Await",
        difficultyLevel: "INTERMEDIATE",
      },
      lesson: {
        title: "Promises",
        content: [
          { type: "paragraph", content: "Promises representam um valor que pode estar disponível agora, no futuro ou nunca." }
        ],
        tips: ["Sempre trate erros com .catch() ou try/catch."],
        codeExamples: [
          {
            title: "Fetch API",
            code: "fetch(url).then(res => res.json()).then(data => console.log(data));",
            explanation: [{ type: "paragraph", content: "Fazendo uma requisição assíncrona." }]
          }
        ],
        externalResources: [],
        practiceText: "Pronto para o futuro?",
        practiceXP: 35,
        practiceExercises: 2
      },
      practice: {
        title: "Desafio Assíncrono",
        questions: [
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Qual palavra-chave usamos para esperar uma Promise?",
            options: ["wait", "await", "stop", "hold"],
            correctAnswer: 1,
            explanation: "await é usado para esperar a resolução de uma Promise.",
            order: 1
          }
        ],
        achievements: [{ name: "Mestre do Tempo", icon: "Timer" }]
      }
    },
    {
      unit: {
        title: "Arquitetura e Performance",
        icon: "Zap",
        description: "Otimização profunda e padrões",
        difficultyLevel: "ADVANCED",
      },
      lesson: {
        title: "Memory Management",
        content: [
          { type: "paragraph", content: "Entender como o Garbage Collector funciona é crucial para apps de alta performance." }
        ],
        tips: ["Evite memory leaks limpando event listeners."],
        codeExamples: [],
        externalResources: [],
        practiceText: "Desafio de mestre!",
        practiceXP: 50,
        practiceExercises: 1
      },
      practice: {
        title: "Desafio de Performance",
        questions: [
          {
            type: QuestionType.TRUE_FALSE,
            question: "Memory leaks podem causar lentidão no app.",
            correctAnswer: 0,
            explanation: "Sim, vazamentos de memória consomem recursos e degradam a performance.",
            order: 1
          }
        ],
        achievements: [{ name: "Arquiteto de Software", icon: "Crown" }]
      }
    }
  ];

  let previousUnitId: string | null = null;

  for (let i = 0; i < mockData.length; i++) {
    const data = mockData[i];
    
    const unitId = uuidv7();
    const unit = {
      _id: unitId,
      ...data.unit,
      color: colorPalette[i % colorPalette.length],
      prerequisiteUnitId: previousUnitId,
      order: i + 1,
      language: "JavaScript",
      languageId: languageDoc._id,
      isActive: true,
    };

    const lessonId = uuidv7();
    const lesson = {
      _id: lessonId,
      unitId: unitId,
      unitTitle: unit.title,
      ...data.lesson,
    };

    const practiceId = uuidv7();
    const practice = {
      _id: practiceId,
      lessonId: lessonId,
      ...data.practice,
      questions: data.practice.questions.map((q, idx) => ({
        ...q,
        options: q.type === QuestionType.TRUE_FALSE ? ["Verdadeiro", "Falso"] : q.options,
        order: q.order || idx + 1
      }))
    };

    await UnitModuleModel.create(unit);
    await LessonModuleModel.create(lesson);
    await PracticeModuleModel.create(practice);

    previousUnitId = unitId;
    console.log(`✅ Mock Unit "${unit.title}" created.`);
  }

  console.log("🏁 Mock seeding completed successfully!");
}
