import { UserModuleModel } from "../user-module.schema.ts";
import { NotFoundError } from "../../../application/error/application.error.ts";

export class UserUpdatePushTokenUseCase {
  async handle(userId: string, pushToken: string) {
    const user = await UserModuleModel.findById(userId);

    if (!user) {
      throw new NotFoundError({ message: "Usuário não encontrado." });
    }

    user.pushToken = pushToken;
    await user.save();

    return { message: "Token de notificação atualizado com sucesso." };
  }
}
