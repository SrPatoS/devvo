import crypto from "crypto";
import type { ApiResponse } from "../../../application/api/application.api.ts";
import { BadRequestError } from "../../../application/error/application.error.ts";
import { logger } from "../../../logger.ts";
import { CacheTTL } from "../../../providers/dragonflydb/dragonflydb.base.ts";
import { NodemailerProvider } from "../../../providers/nodemailer/nodemailer.provider.ts";
import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { PasswordResetModuleCache } from "../password-reset-module.cache.ts";
import { PasswordResetModuleHelper } from "../password-reset-module.helper.ts";
import type { PasswordResetSendCode } from "../password-reset-module.validation.ts";

export class PasswordResetModuleSendCodeUseCase {
  private readonly passwordResetModuleCache: PasswordResetModuleCache;
  private readonly nodemailerProvider: NodemailerProvider;
  constructor() {
    this.passwordResetModuleCache = new PasswordResetModuleCache();
    this.nodemailerProvider = new NodemailerProvider();
  }
  async handle(data: PasswordResetSendCode): Promise<ApiResponse> {
    const user = await UserModuleModel.findOne({
      isActive: true,
      email: data.email,
    })
      .select({ _id: true, email: true, auth: true })
      .lean();

    if (!user) {
      throw new BadRequestError({ message: "Usuário não encontrado" });
    }

    if (user.auth === "google") {
      throw new BadRequestError({
        message: "Usuários autenticados pelo Google não podem redefinir senha.",
      });
    }

    const code = crypto.randomInt(0, 999999).toString().padStart(6, "0");

    await this.passwordResetModuleCache.set(user._id, code, CacheTTL.MEDIUM);

    await this.nodemailerProvider
      .sendEmail(
        user.email,
        "Seu código de redefinição de senha",
        PasswordResetModuleHelper.getCodeHtml(code)
      )
      .catch((err) => {
        logger.error(err);
        throw new BadRequestError({ message: "Parece que houve um erro" });
      });

    return {
      success: true,
      message: "Código enviado com sucesso",
      data: {},
    };
  }
}
