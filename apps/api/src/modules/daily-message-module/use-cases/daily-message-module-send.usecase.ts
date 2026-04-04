import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { DailyMessageModuleModel } from "../daily-message-module.schema.ts";
import { NotificationProvider } from "../../../providers/notification/notification.provider.ts";

export class DailyMessageModuleSendUseCase {
  private readonly notificationProvider: NotificationProvider;

  constructor() {
    this.notificationProvider = new NotificationProvider();
  }

  async handle() {
    const messages = await DailyMessageModuleModel.find({
      isActive: true
    }).lean();
    if (!messages.length) {
      console.log("No messages to send.");
      return;
    }

    const randomMessage = messages[Math.floor(Math.random() * messages.length)];

    if (!randomMessage) {
      console.log("Random message is undefined.");
      return;
    }

    const users = await UserModuleModel.find({ pushToken: { $exists: true, $ne: null }, isActive: true })
      .select("pushToken")
      .lean();

    const tokens = users.map(u => u.pushToken).filter(Boolean) as string[];

    if (!tokens.length) {
      console.log("No tokens to send.");
      return;
    }

    const chunkSize = 100;
    for (let i = 0; i < tokens.length; i += chunkSize) {
      const chunk = tokens.slice(i, i + chunkSize);
      await this.notificationProvider.send(
        chunk,
        randomMessage.title,
        randomMessage.text,
        { type: "daily_message" }
      );
    }
  }
}
