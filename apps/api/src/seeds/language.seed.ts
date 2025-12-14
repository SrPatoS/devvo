import { LanguageModuleModel } from "../modules/language-module/language-module.schema.ts";

export async function languageSeed() {
  const languages = [
    {
      name: "JavaScript",
      color: "#F7DF1E",
      icon: "FileCode", // or Braces
      difficultyLevels: ["BEGINNER", "INTERMEDIATE", "ADVANCED"],
    },
    {
      name: "Python",
      color: "#3776AB",
      icon: "Terminal",
      difficultyLevels: ["BEGINNER", "INTERMEDIATE", "ADVANCED"],
    },
    {
      name: "Java",
      color: "#007396",
      icon: "Coffee",
      difficultyLevels: ["INTERMEDIATE", "ADVANCED"],
    },
    {
      name: "C#",
      color: "#239120",
      icon: "Hash",
      difficultyLevels: ["INTERMEDIATE", "ADVANCED"],
    },
    {
      name: "Portugol",
      color: "#58CC02",
      icon: "MessageSquareCode",
      difficultyLevels: ["BEGINNER"],
    },
    {
      name: "HTML/CSS",
      color: "#E34F26",
      icon: "Layout",
      difficultyLevels: ["BEGINNER", "INTERMEDIATE"],
    },
  ];

  for (const lang of languages) {
    const existing = await LanguageModuleModel.findOne({ name: lang.name });
    if (!existing) {
      await LanguageModuleModel.create(lang);
      console.log(`Language ${lang.name} created.`);
    } else {
      // Update fields to ensure icons/colors are current
      existing.color = lang.color;
      existing.icon = lang.icon;
      existing.difficultyLevels = lang.difficultyLevels;
      await existing.save();
      console.log(`Language ${lang.name} updated.`);
    }
  }
}
