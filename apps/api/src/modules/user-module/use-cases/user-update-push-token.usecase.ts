import type { ApiResponse } from "../../../application/api/application.api.ts";
import { UserModuleModel } from "../user-module.schema.ts";
import { NotFoundError } from "../../../application/error/application.error.ts";

export class UserUpdatePushTokenUseCase {
  async handle(userId: string, pushToken: string): Promise<ApiResponse> {
    const user = await UserModuleModel.findById(userId);

    if (!user) {
      throw new NotFoundError({ message: "Usuário não encontrado." });
    }

    user.pushToken = pushToken;
    await user.save();

    return {
      success: true,
      message: "Token de notificação atualizado com sucesso.",
    };
  }
}
