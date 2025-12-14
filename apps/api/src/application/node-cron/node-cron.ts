import cron from "node-cron";
import { cronList } from "../../cron.ts";
import { environment } from "../../environment.ts";

export interface IScheduled {
  cron: string;
  consumer: () => Promise<void>;
}

export function configureScheduled() {
  if (!environment.runCronJobs) {
    return;
  }

  for (const scheduled of cronList) {
    cron.schedule(scheduled.cron, scheduled.consumer, {
      timezone: "America/Sao_Paulo",
    });
  }
}
