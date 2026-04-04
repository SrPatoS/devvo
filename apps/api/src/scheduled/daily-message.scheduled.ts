import type { IScheduled } from "../application/node-cron/node-cron.ts";
import { DailyMessageModuleSendUseCase } from "../modules/daily-message-module/use-cases/daily-message-module-send.usecase.ts";

export class DailyMessageScheduled implements IScheduled {
  cron = "0 10 * * *";

  async consumer() {
    await new DailyMessageModuleSendUseCase().handle();
  }
}
