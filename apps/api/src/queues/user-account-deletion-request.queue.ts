import { UserGenerateDataExportUseCase } from "../modules/user-module/use-cases/user-generate-data-export.usecase.ts";
import { UserModuleModel } from "../modules/user-module/user-module.schema.ts";
import { NodemailerProvider } from "../providers/nodemailer/nodemailer.provider.ts";
import type { IQueue } from "../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../queue-name.enum.ts";


export class UserAccountDeletionRequestQueue implements IQueue {
  name = QueueName.USER_ACCOUNT_DELETION_REQUEST;
  delayToNextProcessMs = 0;
  batchSize = 1;
  consumer = this.process.bind(this);

  async process(date: Date, message: { userId: string }) {
    console.log(`Processing deletion request for user ${message.userId}`);

    const user = await UserModuleModel.findById(message.userId);
    if (!user) {
      console.error(`User ${message.userId} not found for deletion request`);
      return;
    }

    // Generate Data Export
    const exportUseCase = new UserGenerateDataExportUseCase();
    const dataExport = await exportUseCase.handle(message.userId);

    // Send Email
    const emailProvider = new NodemailerProvider();
    const deletionDate = new Date();
    deletionDate.setDate(deletionDate.getDate() + 20);

    const backupDate = new Date();
    backupDate.setDate(backupDate.getDate() + 30);

    const html = `
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>Exclusão de Conta</title>
  <style>
    body {
      background: #f5f7fb;
      font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial;
      margin: 0;
      padding: 24px;
      color: #0f172a;
    }
    .container {
      max-width: 600px;
      margin: 24px auto;
      background: #ffffff;
      border-radius: 12px;
      box-shadow: 0 8px 30px rgba(12,18,30,0.06);
      overflow: hidden;
    }
    .header {
      padding: 20px;
      text-align: center;
      background: linear-gradient(90deg, #FF5252, #D32F2F);
      color: #fff;
    }
    .brand {
      font-weight: 700;
      font-size: 18px;
      letter-spacing: 0.4px;
    }
    .content {
      padding: 32px;
    }
    h1 {
      margin: 0 0 12px 0;
      font-size: 20px;
      color: #0f172a;
      text-align: center;
    }
    p {
      margin: 0 0 16px 0;
      color: #475569;
      line-height: 1.5;
    }
    .warning-box {
      background: #FFF5F5;
      border: 1px solid #FFCDD2;
      border-radius: 8px;
      padding: 16px;
      margin: 20px 0;
      color: #B71C1C;
      text-align: center;
    }
    .date {
      font-weight: bold;
      font-size: 18px;
      display: block;
      margin-top: 8px;
    }
    .footer {
      padding: 18px 24px;
      text-align: center;
      font-size: 13px;
      color: #94a3b8;
      background: #fbfdff;
    }
    .small {
      font-size: 13px;
      color: #64748b;
    }

    @media (max-width: 420px) {
      .content { padding: 20px; }
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="brand">CodeQuest</div>
    </div>

    <div class="content">
      <h1>Solicitação de Exclusão de Conta</h1>
      <p>Olá, <strong>${user.name}</strong>.</p>
      <p>Recebemos sua solicitação para excluir sua conta no CodeQuest.</p>
      
      <div class="warning-box">
        Sua conta foi agendada para exclusão em:
        <span class="date">${deletionDate.toLocaleDateString("pt-BR")}</span>
        <span style="font-size: 12px; opacity: 0.8">(daqui a 20 dias)</span>
      </div>

      <p>Durante este período, você pode <strong>cancelar a exclusão</strong> simplesmente fazendo login novamente no aplicativo.</p>
      <p>Após a exclusão, seus dados serão mantidos em nossos backups por mais 10 dias (totalizando 30 dias desde a solicitação), e então serão permanentemente removidos.</p>
      <p>Em anexo, você encontrará um arquivo CSV contendo seus dados pessoais armazenados em nossa plataforma.</p>
    </div>

    <div class="footer">
      <div class="small">Se você não solicitou a exclusão, faça login imediatamente para cancelar o processo.</div>
    </div>
  </div>
</body>
</html>
    `;

    await emailProvider.sendEmail(
      user.email,
      "Solicitação de Exclusão de Conta - CodeQuest",
      html,
      [
        {
          filename: "codequest-data-export.csv",
          content: Buffer.from(dataExport),
        },
      ]
    );

    console.log(`Deletion request email sent to ${user.email}`);
  }
}
