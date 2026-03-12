import { BadRequestError } from "../../../application/error/application.error.ts";
import { UserModuleModel } from "../user-module.schema.ts";

export class UserDeductHeartUseCase {
  constructor() {}

  async handle(userId: string) {
    const user = await UserModuleModel.findById(userId);
    if (!user) {
      throw new BadRequestError({ message: "Usuário não encontrado." });
    }

    if (user.hearts <= 0) {
      return { success: true, hearts: 0 }; // Already at zero, keep it there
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

    return { 
      success: true, 
      hearts: newHearts 
    };
  }
}
