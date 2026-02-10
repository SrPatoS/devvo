import { LanguageModuleModel } from "../modules/language-module/language-module.schema.ts";

export async function languageSeed() {
  const languages = [
    {
      name: "JavaScript",
      color: "#F7DF1E",
      icon: "FileCode", // or Braces
      difficultyLevels: ["BEGINNER", "INTERMEDIATE", "ADVANCED"],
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
