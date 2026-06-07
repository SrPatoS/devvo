import { BannerModuleModel } from "../modules/banner-module/banner-module.schema.ts";
import { BannerResponseModuleModel } from "../modules/banner-response-module/banner-response-module.schema.ts";
import { UserModuleModel } from "../modules/user-module/user-module.schema.ts";
import { NodemailerProvider } from "../providers/nodemailer/nodemailer.provider.ts";

const TCC_SURVEY_URL = "https://forms.gle/ZJLVDfmPGYkTiHDJ9";

function getTccSurveyEmailHtml(name: string) {
  const firstName = name?.split(" ")[0] || "dev";

  return `
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Pesquisa do TCC sobre o Devvo</title>
</head>
<body style="margin:0;padding:0;background:#f4f6f8;font-family:Arial,Helvetica,sans-serif;color:#1f2937;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f4f6f8;padding:32px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e5e7eb;">
          <tr>
            <td style="padding:28px 28px 12px;">
              <h1 style="margin:0;color:#111827;font-size:24px;line-height:32px;">Pesquisa do TCC sobre o Devvo</h1>
              <p style="margin:16px 0 0;font-size:16px;line-height:24px;color:#374151;">Oi, ${firstName}! Tudo bem?</p>
              <p style="margin:12px 0 0;font-size:16px;line-height:24px;color:#374151;">
                Estou coletando respostas para o meu TCC sobre a experiência de uso do Devvo. Sua opinião ajuda muito a melhorar o app e validar o projeto.
              </p>
              <p style="margin:12px 0 0;font-size:16px;line-height:24px;color:#374151;">
                Ao responder pelo app, você desbloqueia uma conquista especial e ganha +100 XP.
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 28px 28px;">
              <a href="${TCC_SURVEY_URL}" style="display:inline-block;background:#7F5AF0;color:#ffffff;text-decoration:none;font-weight:700;border-radius:12px;padding:14px 18px;font-size:15px;">
                Responder pesquisa
              </a>
              <p style="margin:18px 0 0;font-size:13px;line-height:20px;color:#6b7280;">
                Se o botão não funcionar, acesse: <a href="${TCC_SURVEY_URL}" style="color:#7F5AF0;">${TCC_SURVEY_URL}</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function tccSurveyEmailSeed(targetEmail?: string) {
  console.log("📧 Starting TCC survey email seed...");

  const banner = await BannerModuleModel.findOne({
    actionUrl: TCC_SURVEY_URL,
    isActive: true,
  })
    .select("_id title")
    .lean();

  if (!banner) {
    console.log("TCC survey banner not found.");
    return;
  }

  const responses = await BannerResponseModuleModel.find({
    bannerId: banner._id.toString(),
    isActive: true,
  })
    .select("userId")
    .lean();

  const respondedUserIds = responses.map((response) => response.userId);
  const query: Record<string, any> = {
    isActive: true,
    email: { $exists: true, $ne: null },
    _id: { $nin: respondedUserIds },
  };

  if (targetEmail) {
    query.email = targetEmail;
  }

  const users = await UserModuleModel.find(query).select("name email").lean();

  if (!users.length) {
    console.log("No users found to receive the TCC survey email.");
    return;
  }

  const nodemailerProvider = new NodemailerProvider();

  console.log(`Sending TCC survey email to ${users.length} user(s).`);

  for (const user of users) {
    await nodemailerProvider.sendEmail(
      user.email,
      "Pesquisa do TCC sobre o Devvo",
      getTccSurveyEmailHtml(user.name)
    );

    console.log(`Sent TCC survey email to ${user.email}.`);
  }

  console.log("TCC survey email seed completed.");
}
