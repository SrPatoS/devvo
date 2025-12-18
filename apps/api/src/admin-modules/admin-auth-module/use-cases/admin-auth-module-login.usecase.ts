import type { ApiResponse } from "../../../application/api/application.api.ts";
import type { AdminAuthPayload } from "../admin-auth-module.validation.ts";
import { type UserModule, UserModuleModel } from "../../../modules/user-module/user-module.schema.ts";
import { BadRequestError, NotFoundError } from "../../../application/error/application.error.ts";
import { HashHelper } from "../../../application/helper/hash.helper.ts";
import jwt from "jsonwebtoken";
import { environment } from "../../../environment.ts";
import { AdminAuthModuleModel } from "../admin-auth-module.schema.ts";
import { AdminAuthModuleCache } from "../admin-auth-module.cache.ts";

export class AdminAuthModuleLoginUseCase {
  private cache = new AdminAuthModuleCache();

  async handle(data: AdminAuthPayload): Promise<ApiResponse<{ token: string }>> {
    const user = <UserModule>await UserModuleModel.findOne({
      email: data.email,
    }).lean();

    if (!user) {
      throw new NotFoundError({
        message: "Email ou senha incorreta!",
      });
    }

    const isAdmin = await AdminAuthModuleModel.findOne({ userId: user._id }).lean();

    if (!isAdmin) {
      throw new BadRequestError({
        message: "Acesso negado. Usuário não é um administrador.",
      });
    }

    const checkPassword = await HashHelper.passwordVerify(user.password, data.password);

    if (!checkPassword) {
      throw new BadRequestError({
        message: "Email ou senha incorreta!",
      });
    }

    const cachedCode = await this.cache.get<string>(`login-code:${data.email}`);

    if (!cachedCode || cachedCode !== data.code) {
      throw new BadRequestError({
        message: "Código de verificação inválido ou expirado.",
      });
    }

    // Remover o código após o uso
    await this.cache.delete(`login-code:${data.email}`);

    const payload: Object = {
      id: user._id,
      isAdmin: true,
    };

    const config: jwt.SignOptions = {
      expiresIn: "2h", // Sessão admin um pouco mais longa talvez?
    };

    const token = jwt.sign(payload, environment.jwtSecret, config);

    return {
      message: "Login realizado com sucesso!",
      success: true,
      data: {
        token,
      },
    };
  }
}
