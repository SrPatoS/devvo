import { UserModuleModel } from "../user-module.schema.ts";
import { BadRequestError } from "../../../application/error/application.error.ts";
import { RabbitmqProvider } from "../../../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../../../queue.ts";

export class UserRequestAccountDeletionUseCase {
  async handle(userId: string) {
    const user = await UserModuleModel.findById(userId);

    if (!user) {
      throw new BadRequestError({ message: "User not found." });
    }

    if (user.deletionScheduledAt) {
      throw new BadRequestError({ message: "Account already scheduled for deletion." });
    }

    const deletionDate = new Date();
    deletionDate.setDate(deletionDate.getDate() + 20);

    user.deletionScheduledAt = deletionDate;
    user.isActive = false; // Deactivate account immediately (soft delete)
    await user.save();

    // Publish to queue to send email with export
    const rabbitMQ = new RabbitmqProvider();
    await rabbitMQ.add(QueueName.USER_ACCOUNT_DELETION_REQUEST, { userId });

    return {
      message: "Account scheduled for deletion.",
      deletionScheduledAt: deletionDate,
    };
  }
}
