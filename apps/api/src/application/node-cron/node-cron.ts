import cron from "node-cron";
import { cronList } from "../../cron.ts";

export interface IScheduled {
  cron: string;
  consumer: () => Promise<void>;
}

export function configureScheduled() {
  for (const scheduled of cronList) {
    cron.schedule(scheduled.cron, scheduled.consumer, {
      timezone: "America/Sao_Paulo",
    });
  }
}
