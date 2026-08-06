import { HashHelper } from "../../../application/helper/hash.helper.ts";
import type { ApiResponse } from "../../../application/api/application.api.ts";
import { UserModuleModel } from "../user-module.schema.ts";

export class UserChangePasswordUseCase {
  async handle(
    userId: string,
    currentPassword: string,
    newPassword: string
  ): Promise<ApiResponse> {
    const user = await UserModuleModel.findById(userId).select("+password");

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    const isPasswordValid = await HashHelper.passwordVerify(
      user.password,
      currentPassword
    );

    if (!isPasswordValid) {
      throw new Error("Senha atual incorreta");
    }

    const hashedPassword = await HashHelper.passwordHash(newPassword);

    await UserModuleModel.findByIdAndUpdate(userId, {
      password: hashedPassword,
    });

    return { success: true, message: "Senha alterada com sucesso" };
  }
}
