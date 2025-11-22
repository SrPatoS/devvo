import type { IScheduled } from "../application/node-cron/node-cron.ts";
import { UserModuleModel } from "../modules/user-module/user-module.schema.ts";
import { UserDeleteAccountUseCase } from "../modules/user-module/use-cases/user-delete-account.usecase.ts";

export class UserDeletionCleanupScheduled implements IScheduled {
  // Run every day at midnight
  cron = "0 0 * * *";

  async consumer() {
    console.log("Running User Deletion Cleanup Job...");
    
    const now = new Date();
    const usersToDelete = await UserModuleModel.find({
      deletionScheduledAt: { $lt: now },
    });

    if (usersToDelete.length === 0) {
      console.log("No users scheduled for deletion.");
      return;
    }

    console.log(`Found ${usersToDelete.length} users to delete.`);
    const useCase = new UserDeleteAccountUseCase();

    for (const user of usersToDelete) {
      try {
        await useCase.handle(user._id.toString());
      } catch (error) {
        console.error(`Failed to delete user ${user._id}:`, error);
      }
    }
  }
}
