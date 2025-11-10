import argon2 from "argon2";
import type { ApiResponse } from "../../../application/api/application.api.ts";
import { argon2Config } from "../../../application/config/argon2.config.ts";
import { BadRequestError } from "../../../application/error/application.error.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { PasswordResetModuleCache } from "../password-reset-module.cache.ts";
import type { PasswordReset } from "../password-reset-module.validation.ts";

export class PasswordResetModuleResetUseCase {
  private readonly passwordResetModuleCache: PasswordResetModuleCache;
  constructor() {
    this.passwordResetModuleCache = new PasswordResetModuleCache();
  }
  async handle(data: PasswordReset): Promise<ApiResponse> {
    const user = await UserModuleModel.findOne({
      isActive: true,
      email: data.email,
    })
      .select({ _id: true, email: true })
      .lean();

    if (!user) {
      throw new BadRequestError({ message: "Usuário não encontrado" });
    }

    const storedCode = await this.passwordResetModuleCache.get(user._id);

    if (storedCode !== data.code) {
      throw new BadRequestError({ message: "Código inválido" });
    }

    const hash = await argon2.hash(data.newPassword, argon2Config);

    await UserModuleModel.updateOne(
      {
        _id: user._id,
      },
      {
        $set: {
          password: hash,
        },
      }
    ).exec();

    return {
      success: true,
      message: "Senha redefinida com sucesso",
      data: {},
    };
  }
}
