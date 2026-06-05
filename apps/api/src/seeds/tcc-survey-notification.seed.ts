import { UserModuleModel } from "../modules/user-module/user-module.schema.ts";
import { NotificationProvider } from "../providers/notification/notification.provider.ts";

export async function tccSurveyNotificationSeed() {
  console.log("📣 Starting TCC survey notification seed...");

  const users = await UserModuleModel.find({
    isActive: true,
    pushToken: { $exists: true, $ne: null },
  })
    .select("pushToken")
    .lean();

  const tokens = [
    ...new Set(users.map((user) => user.pushToken).filter(Boolean)),
  ] as string[];

  if (!tokens.length) {
    console.log("No push tokens found.");
    return;
  }

  const notificationProvider = new NotificationProvider();
  const chunkSize = 100;
  const title = "Pesquisa do TCC sobre o Devvo";
  const body =
    "Responda um formulário rápido sobre sua experiência com o app e ganhe +100 XP e uma conquista especial.";

  console.log(`Sending TCC survey notification to ${tokens.length} users.`);

  for (let i = 0; i < tokens.length; i += chunkSize) {
    const chunk = tokens.slice(i, i + chunkSize);
    await notificationProvider.send(chunk, title, body, {
      type: "tcc_survey",
      url: "https://forms.gle/ZJLVDfmPGYkTiHDJ9",
      screen: "dashboard",
    });

    console.log(
      `Sent notification batch ${Math.floor(i / chunkSize) + 1}/${Math.ceil(
        tokens.length / chunkSize
      )}.`
    );
  }

  console.log("TCC survey notification seed completed.");
}
