import type { Context } from "hono";

export class ReferenceModuleController {
  async getReferences(c: Context) {
    const difficulties = [
      {
        id: "BEGINNER",
        title: "Iniciante",
        description: "Nunca programei ou sei muito pouco.",
        icon: "Code2",
        color: "#58CC02",
      },
      {
        id: "INTERMEDIATE",
        title: "Intermediário",
        description: "Já entendo lógica e criei alguns scripts.",
        icon: "Brain",
        color: "#FF9600",
      },
      {
        id: "ADVANCED",
        title: "Avançado",
        description: "Trabalho com isso ou tenho muita experiência.",
        icon: "Trophy",
        color: "#FF4B4B",
      },
    ];

    const languages = [
      {
        id: "Javascript",
        name: "JavaScript",
        color: "#F7DF1E",
        difficultyLevels: ["BEGINNER", "INTERMEDIATE", "ADVANCED"],
      },
      {
        id: "Python",
        name: "Python",
        color: "#3776AB",
        difficultyLevels: ["BEGINNER", "INTERMEDIATE", "ADVANCED"],
      },
      {
        id: "Java",
        name: "Java",
        color: "#007396",
        difficultyLevels: ["INTERMEDIATE", "ADVANCED"],
      },
      {
        id: "C#",
        name: "C#",
        color: "#239120",
        difficultyLevels: ["INTERMEDIATE", "ADVANCED"],
      },
      {
        id: "Portugol",
        name: "Portugol",
        color: "#58CC02",
        difficultyLevels: ["BEGINNER"],
      },
      {
        id: "HTML/CSS",
        name: "HTML/CSS",
        color: "#E34F26",
        difficultyLevels: ["BEGINNER", "INTERMEDIATE"],
      },
    ];

    return c.json({
      difficulties,
      languages,
    });
  }
}
