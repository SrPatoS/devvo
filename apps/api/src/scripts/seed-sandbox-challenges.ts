import { SandboxChallengeModel } from "../modules/sandbox-module/sandbox-challenge.schema.ts";

const CHALLENGES = [
  // Javascript
  {
    title: "Soma Simples",
    description: "Dado dois inteiros, retorne a soma deles.",
    language: "javascript",
    difficultyId: "019b1a34-f5ba-71db-8574-75f7a6f3e3a8", // BEGINNER ID (from seed-difficulties)
    points: 10,
    initialCode:
      "const a = 5;\nconst b = 3;\n// Escreva seu código aqui\nconsole.log(a + b);",
  },
  {
    title: "Par ou Ímpar",
    description: "Verifique se o número é par.",
    language: "javascript",
    difficultyId: "019b1a34-f78c-70ac-9152-1b999288db85", // EASY/INTERMEDIATE ID (example, check DB)
    points: 20,
    initialCode:
      "const num = 4;\n// Se par imprima 'Par', se ímpar imprima 'Ímpar'\nif (num % 2 === 0) console.log('Par'); else console.log('Ímpar');",
  },
  // Python
  {
    title: "Hello Python",
    description: "Imprima 'Olá Python' no console.",
    language: "python",
    difficultyId: "019b1a34-f5ba-71db-8574-75f7a6f3e3a8", // BEGINNER ID
    points: 10,
    initialCode: "print('Olá Python')",
  },
  {
    title: "Fatorial",
    description: "Calcule o fatorial de 5.",
    language: "python",
    difficultyId: "019b1a34-f8b8-7054-a32b-27fb18f797fe", // HARD ID (example)
    points: 50,
    initialCode: "import math\nprint(math.factorial(5))",
  },
];

export async function seedSandBox() {
  await SandboxChallengeModel.insertMany(CHALLENGES);

  console.log("✅ Desafios inseridos com sucesso!");
  process.exit(0);
}
