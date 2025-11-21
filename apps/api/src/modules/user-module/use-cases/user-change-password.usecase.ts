import argon2 from "argon2";
import { argon2Config } from "../../../application/config/argon2.config.ts";
import { UserModuleModel } from "../user-module.schema.ts";

export class UserChangePasswordUseCase {
  async handle(userId: string, currentPassword: string, newPassword: string) {
    const user = await UserModuleModel.findById(userId).select("+password");

    if (!user) {
      throw new Error("Usuário não encontrado");
    }

    // Verify current password
    const isPasswordValid = await argon2.verify(user.password, currentPassword);
    if (!isPasswordValid) {
      throw new Error("Senha atual incorreta");
    }

    // Hash new password
    const hashedPassword = await argon2.hash(newPassword, argon2Config);

    // Update password
    await UserModuleModel.findByIdAndUpdate(userId, {
      password: hashedPassword,
    });

    return { success: true, message: "Senha alterada com sucesso" };
  }
}
