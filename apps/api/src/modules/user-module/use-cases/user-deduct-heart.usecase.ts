import type { ApiResponse } from "../../../application/api/application.api.ts";
import { BadRequestError } from "../../../application/error/application.error.ts";
import { UserModuleModel } from "../user-module.schema.ts";

export class UserDeductHeartUseCase {
  constructor() {}

  async handle(userId: string): Promise<ApiResponse> {
    const user = await UserModuleModel.findById(userId);
    if (!user) {
      throw new BadRequestError({ message: "Usuário não encontrado." });
    }

    if (user.hearts <= 0) {
      return { success: true, data: { hearts: 0 } }; // Already at zero, keep it there
    }

    const newHearts = user.hearts - 1;
    
    await UserModuleModel.updateOne(
      { _id: userId },
      { 
        $set: { 
          hearts: newHearts,
          // If we lose a heart and it was 5, we should record the timestamp for regeneration
          ...(user.hearts === user.maxHearts ? { lastHeartRegen: new Date() } : {})
        } 
      }
    );

    return { success: true, data: { hearts: newHearts } };
  }
}
