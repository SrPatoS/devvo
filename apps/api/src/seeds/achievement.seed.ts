import {
  AchievementModuleModel,
  AchievementCategory,
  AchievementTier,
} from "../modules/achievement-module/achievement-module.schema.ts";

export async function achievementSeed() {
  console.log("🏆 Starting achievement seed...");

  const achievements = [
    // --- PROGRESSION ---
    {
      title: "Primeiros Passos",
      description: "Complete sua primeira unidade.",
      icon: "Footprints",
      category: AchievementCategory.PROGRESSION,
      tier: AchievementTier.BRONZE,
      requirementCode: "UNITS_COMPLETED",
      requirementValue: 1,
      xpReward: 50,
      coinReward: 10,
    },
    {
      title: "Explorador de Código",
      description: "Complete 10 unidades de qualquer linguagem.",
      icon: "Compass",
      category: AchievementCategory.PROGRESSION,
      tier: AchievementTier.SILVER,
      requirementCode: "UNITS_COMPLETED",
      requirementValue: 10,
      xpReward: 200,
      coinReward: 50,
    },
    {
      title: "Mestre da Sintaxe",
      description: "Complete 50 unidades.",
      icon: "Crown",
      category: AchievementCategory.PROGRESSION,
      tier: AchievementTier.GOLD,
      requirementCode: "UNITS_COMPLETED",
      requirementValue: 50,
      xpReward: 1000,
      coinReward: 200,
    },

    // --- STREAK ---
    {
      title: "No Caminho Certo",
      description: "Mantenha uma ofensiva de 3 dias.",
      icon: "Flame",
      category: AchievementCategory.STREAK,
      tier: AchievementTier.BRONZE,
      requirementCode: "STREAK_DAYS",
      requirementValue: 3,
      xpReward: 100,
      coinReward: 20,
    },
    {
      title: "Inabalável",
      description: "Mantenha uma ofensiva de 30 dias.",
      icon: "Zap",
      category: AchievementCategory.STREAK,
      tier: AchievementTier.GOLD,
      requirementCode: "STREAK_DAYS",
      requirementValue: 30,
      xpReward: 1500,
      coinReward: 500,
    },

    // --- SPECIAL ---
    {
      title: "Corujão",
      description: "Pratique entre meia-noite e 4 da manhã.",
      icon: "Moon",
      category: AchievementCategory.SPECIAL,
      tier: AchievementTier.SILVER,
      requirementCode: "NIGHT_OWL",
      requirementValue: 1,
      xpReward: 150,
      coinReward: 30,
    },
    {
      title: "Voz da Comunidade",
      description: "Contribuiu respondendo uma pesquisa sobre o Devvo.",
      icon: "MessageCircleHeart",
      category: AchievementCategory.SPECIAL,
      tier: AchievementTier.BRONZE,
      requirementCode: "BANNER_COMPLETED:TCC_SURVEY_2026",
      requirementValue: 1,
      xpReward: 100,
      coinReward: 0,
    },
  ];

  await AchievementModuleModel.deleteMany({});

  for (const data of achievements) {
    await AchievementModuleModel.create(data);
    console.log(`✅ Achievement "${data.title}" created.`);
  }

  console.log("🏁 Achievement seeding completed!");
}
