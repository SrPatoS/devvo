import { v7 as uuidv7 } from "uuid";
import { LanguageModuleModel } from "../modules/language-module/language-module.schema.ts";
import { UnitModuleModel, QuestionType } from "../modules/unit-module/unit-module.schema.ts";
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

  console.log("Seeding units (upsert mode)...");

  const mockData = [
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d01",
      title: "Introdução ao JavaScript",
      icon: "FileCode",
      description: "Fundamentos básicos da linguagem",
      difficultyLevel: "BEGINNER",
      lesson: {
        title: "Variáveis e Tipos",
        practiceText: "Vamos testar o que você aprendeu?",
        practiceXP: 20,
        practiceExercises: 2,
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
            order: 1,
          },
          {
            type: QuestionType.TRUE_FALSE,
            question: "JavaScript é uma linguagem de tipagem estática.",
            options: ["Verdadeiro", "Falso"],
            correctAnswer: 1,
            explanation: "JavaScript é dinamicamente tipado.",
            order: 2,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d02",
      title: "Estruturas de Controle",
      icon: "GitBranch",
      description: "Tomada de decisão e loops",
      difficultyLevel: "BEGINNER",
      lesson: {
        title: "Condicionais e Loops",
        practiceText: "Pronto para os desafios?",
        practiceXP: 25,
        practiceExercises: 2,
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
            order: 1,
          },
          {
            type: QuestionType.MULTIPLE_CHOICE,
            question: "Como verificamos se uma condição é verdadeira?",
            options: ["if", "for", "while", "do"],
            correctAnswer: 0,
            explanation: "Usamos if para checar condições.",
            order: 2,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d03",
      title: "Funções e Escopo",
      icon: "FunctionSquare",
      description: "Organizando lógica em blocos",
      difficultyLevel: "INTERMEDIATE",
      lesson: {
        title: "Arrow Functions",
        practiceText: "Vamos programar algumas funções?",
        practiceXP: 30,
        practiceExercises: 1,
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
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d04",
      title: "Assincronismo",
      icon: "Clock",
      description: "Trabalhando com Promises e Async/Await",
      difficultyLevel: "INTERMEDIATE",
      lesson: {
        title: "Promises",
        practiceText: "Pronto para o futuro?",
        practiceXP: 35,
        practiceExercises: 1,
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
            order: 1,
          },
        ],
      },
    },
    {
      _id: "018f5e7c-4a3d-7b2e-9d1c-5f6a7b8c9d05",
      title: "Arquitetura e Performance",
      icon: "Zap",
      description: "Otimização profunda e padrões",
      difficultyLevel: "ADVANCED",
      lesson: {
        title: "Memory Management",
        practiceText: "Desafio de mestre!",
        practiceXP: 50,
        practiceExercises: 1,
      },
      practice: {
        title: "Desafio de Performance",
        questions: [
          {
            type: QuestionType.TRUE_FALSE,
            question: "Memory leaks podem causar lentidão no app.",
            options: ["Verdadeiro", "Falso"],
            correctAnswer: 0,
            explanation: "Sim, vazamentos de memória consomem recursos e degradam a performance.",
            order: 1,
          },
        ],
      },
    },
  ];

  const previousUnitIdPerDifficulty: Record<string, string | null> = {
    BEGINNER: null,
    INTERMEDIATE: null,
    ADVANCED: null,
  };

  for (let i = 0; i < mockData.length; i++) {
    const data = mockData[i];

    const unit = {
      title: data.title,
      icon: data.icon,
      description: data.description,
      difficultyLevel: data.difficultyLevel as any,
      color: colorPalette[i % colorPalette.length],
      prerequisiteUnitId: previousUnitIdPerDifficulty[data.difficultyLevel],
      order: i + 1,
      language: "JavaScript",
      languageId: languageDoc._id,
      isActive: true,
      lesson: data.lesson,
      practice: data.practice,
    };

    await UnitModuleModel.updateOne({ _id: data._id }, { $set: unit }, { upsert: true });

    previousUnitIdPerDifficulty[data.difficultyLevel] = data._id;
    console.log(`✅ Mock Unit "${unit.title}" updated/created (${unit.difficultyLevel}).`);
  }

  console.log("🏁 Mock seeding completed successfully!");
}
