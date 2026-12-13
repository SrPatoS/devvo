import { ErrorReportModuleModel } from "../modules/error-report-module/error-report-module.schema.ts";
import type { IQueue } from "../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../queue-name.enum.ts";

export class ErrorReportQueue implements IQueue {
  name = QueueName.ERROR_REPORT;
  delayToNextProcessMs = 1000;
  batchSize = 1;
  consumer = this.process.bind(this);

  async process(
    date: Date,
    message: {
      errorMessage: string;
      errorStack?: string;
      deviceInfo?: string;
      appVersion?: string;
      userId?: string;
      route?: string;
    }
  ) {
    console.log(`Processing error report: ${message.errorMessage}`);

    try {
      await ErrorReportModuleModel.create({
        errorMessage: message.errorMessage,
        errorStack: message.errorStack,
        deviceInfo: message.deviceInfo,
        appVersion: message.appVersion,
        userId: message.userId,
        route: message.route,
        timestamp: new Date(),
        processed: true,
      });

      console.log(`Error report saved successfully`);
    } catch (error) {
      console.error(`Failed to save error report:`, error);
      throw error; // Retry
    }
  }
}
