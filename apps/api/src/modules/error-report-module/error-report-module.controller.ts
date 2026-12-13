import type { Context } from "hono";
import { RabbitmqProvider } from "../../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../../queue-name.enum.ts";

export class ErrorReportModuleController {
  async report(context: Context) {
    const body = await context.req.json();
    
    await RabbitmqProvider.addQueue(QueueName.ERROR_REPORT, {
      errorMessage: body.errorMessage,
      errorStack: body.errorStack,
      deviceInfo: body.deviceInfo,
      appVersion: body.appVersion,
      userId: body.userId,
      route: body.route,
    });

    return context.json({ 
      success: true, 
      message: "Error report received" 
    });
  }
}
