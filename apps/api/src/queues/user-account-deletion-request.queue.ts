import { UserGenerateDataExportUseCase } from "../modules/user-module/use-cases/user-generate-data-export.usecase.ts";
import { UserModuleModel } from "../modules/user-module/user-module.schema.ts";
import { NodemailerProvider } from "../providers/nodemailer/nodemailer.provider.ts";
import type { IQueue } from "../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../queue.ts";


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
      <h1>Solicitação de Exclusão de Conta</h1>
      <p>Olá, ${user.name}.</p>
      <p>Recebemos sua solicitação para excluir sua conta no CodeQuest.</p>
      <p><strong>Sua conta foi agendada para exclusão em: ${deletionDate.toLocaleDateString("pt-BR")} (20 dias).</strong></p>
      <p>Durante este período, você pode cancelar a exclusão fazendo login novamente no aplicativo.</p>
      <p>Após a exclusão, seus dados serão mantidos em nossos backups por mais 10 dias (totalizando 30 dias desde a solicitação), e então serão permanentemente removidos.</p>
      <p>Em anexo, você encontrará um arquivo JSON contendo seus dados pessoais armazenados em nossa plataforma.</p>
      <p>Atenciosamente,<br>Equipe CodeQuest</p>
    `;

    await emailProvider.sendEmail(
      user.email,
      "Solicitação de Exclusão de Conta - CodeQuest",
      html,
      [
        {
          filename: "codequest-data-export.json",
          content: Buffer.from(dataExport),
        },
      ]
    );

    console.log(`Deletion request email sent to ${user.email}`);
  }
}
