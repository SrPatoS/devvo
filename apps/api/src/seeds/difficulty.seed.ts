import { DifficultyModuleModel } from "../modules/difficulty-module/difficulty-module.schema.ts";

export async function difficultySeed() {
  const difficulties = [
    {
      id: "BEGINNER",
      title: "Iniciante",
      description: "Nunca programei ou sei muito pouco.",
      icon: "Code2",
      color: "#58CC02",
      order: 1,
    },
    {
      id: "INTERMEDIATE",
      title: "Intermediário",
      description: "Já entendo lógica e criei alguns scripts.",
      icon: "Brain",
      color: "#FF9600",
      order: 2,
    },
    {
      id: "ADVANCED",
      title: "Avançado",
      description: "Trabalho com isso ou tenho muita experiência.",
      icon: "Trophy",
      color: "#FF4B4B",
      order: 3,
    },
  ];

  for (const diff of difficulties) {
    const existing = await DifficultyModuleModel.findOne({ id: diff.id });
    if (!existing) {
      await DifficultyModuleModel.create(diff);
      console.log(`Difficulty ${diff.title} created.`);
    } else {
      // Update fields to ensure consistency
      existing.title = diff.title;
      existing.description = diff.description;
      existing.icon = diff.icon;
      existing.color = diff.color;
      existing.order = diff.order;
      await existing.save();
      console.log(`Difficulty ${diff.title} updated.`);
    }
  }
}
