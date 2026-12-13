import mongoose from "mongoose";
import { UserModuleModel } from "../modules/user-module/user-module.schema.ts";
import { NotificationProvider } from "../providers/notification/notification.provider.ts";

const CAMPAIGN_ID = "javascript-course-expansion-2026-07";
const CAMPAIGN_COLLECTION = "notification-campaign";
const CHUNK_SIZE = 100;

const notification = {
  title: "Sua trilha JavaScript cresceu! 🚀",
  body: "Chegaram 24 novas unidades: DOM, APIs, testes, arquitetura e projetos. Continue sua jornada!",
  data: {
    type: "course_expansion",
    campaignId: CAMPAIGN_ID,
    language: "javascript",
    route: "/main/(tabs)/dashboard",
  },
};

type NewUnitsNotificationSeedOptions = {
  dryRun?: boolean;
};

export async function seedNewUnitsNotification(
  options: NewUnitsNotificationSeedOptions = {}
) {
  const campaignCollection =
    mongoose.connection.collection(CAMPAIGN_COLLECTION);
  const previousCampaign = await campaignCollection.findOne({
    campaignId: CAMPAIGN_ID,
  });

  if (previousCampaign && !options.dryRun) {
    console.log(
      `ℹ️ A campanha ${CAMPAIGN_ID} já foi enviada em ${previousCampaign.sentAt}.`
    );
    return;
  }

  const users = await UserModuleModel.find({
    isActive: true,
    pushToken: { $exists: true, $ne: null },
  })
    .select("_id pushToken")
    .lean();

  const tokens = [
    ...new Set(users.map((user) => user.pushToken).filter(Boolean)),
  ] as string[];

  console.log(
    `📣 Campanha ${CAMPAIGN_ID}: ${users.length} usuários ativos, ${tokens.length} tokens únicos.`
  );

  if (options.dryRun) {
    console.log("🔎 Dry run concluído. Nenhuma notificação foi enviada.");
    return;
  }

  const provider = new NotificationProvider();
  for (let index = 0; index < tokens.length; index += CHUNK_SIZE) {
    const batch = tokens.slice(index, index + CHUNK_SIZE);
    await provider.send(
      batch,
      notification.title,
      notification.body,
      notification.data
    );
  }

  await campaignCollection.updateOne(
    { campaignId: CAMPAIGN_ID },
    {
      $set: {
        campaignId: CAMPAIGN_ID,
        title: notification.title,
        recipientCount: users.length,
        tokenCount: tokens.length,
        sentAt: new Date(),
      },
    },
    { upsert: true }
  );

  console.log(`✅ Campanha enviada para ${tokens.length} dispositivos.`);
}
