import {
  AchievementCategory,
  AchievementModuleModel,
  AchievementTier,
} from "../modules/achievement-module/achievement-module.schema.ts";
import { BannerPlacement } from "../modules/banner-module/banner-module.schema.ts";
import { BannerModuleModel } from "../modules/banner-module/banner-module.schema.ts";

export async function bannerSeed() {
  console.log("📣 Starting banner seed...");

  await AchievementModuleModel.updateOne(
    { requirementCode: "BANNER_COMPLETED:TCC_SURVEY_2026" },
    {
      $set: {
        title: "Voz da Comunidade",
        description: "Contribuiu respondendo uma pesquisa sobre o Devvo.",
        icon: "MessageCircleHeart",
        category: AchievementCategory.SPECIAL,
        tier: AchievementTier.BRONZE,
        requirementCode: "BANNER_COMPLETED:TCC_SURVEY_2026",
        requirementValue: 1,
        xpReward: 100,
        coinReward: 0,
        isActive: true,
      },
    },
    { upsert: true }
  );

  const banner = {
    title: "Pesquisa do TCC sobre o Devvo",
    description:
      "Responda o formulário do TCC sobre sua experiência com o app e desbloqueie uma recompensa especial.",
    icon: "ClipboardCheck",
    ctaLabel: "Responder pesquisa",
    actionUrl: "https://forms.gle/ZJLVDfmPGYkTiHDJ9",
    placement: BannerPlacement.HOME_TOP,
    priority: 100,
    rewardXp: 100,
    rewardAchievementRequirementCode: "BANNER_COMPLETED:TCC_SURVEY_2026",
    rewardLabel: "+100 XP e conquista",
    backgroundColor: null,
    accentColor: null,
    isActive: true,
  };

  await BannerModuleModel.updateOne(
    { actionUrl: banner.actionUrl },
    { $set: banner },
    { upsert: true }
  );

  console.log(`✅ Banner "${banner.title}" seeded.`);
}
