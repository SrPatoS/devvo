import type { AuthLoginValidation } from "../auth-module.validation.ts";
import { UserAuthOption, type UserModule, UserModuleModel, } from "../../user-module/user-module.schema.ts";
import { BadRequestError, NotFoundError, } from "../../../application/error/application.error.ts";
import jwt from "jsonwebtoken";
import { environment } from "../../../environment.ts";
import type { ApiResponse } from "../../../application/api/application.api.ts";
import crypto from "crypto";
import { AuthModuleModel } from "../auth-module.schema.ts";
import { HashHelper } from "../../../application/helper/hash.helper.ts";

export class AuthModuleLoginUseCase {
  async handle(data: AuthLoginValidation, auth: UserAuthOption = UserAuthOption.DEFAULT): Promise<ApiResponse> {
    let findUser = <UserModule>await UserModuleModel.findOne({
      email: data.email,
    }).lean();

    if (!findUser) {
      throw new NotFoundError({
        message: "Email ou senha incorreta!",
      });
    }

    // Check if user is inactive and NOT scheduled for deletion (banned or manually deactivated)
    if (!findUser.isActive && !findUser.deletionScheduledAt) {
       throw new BadRequestError({
        message: "Conta desativada. Entre em contato com o suporte.",
      });
    }

    // If user is scheduled for deletion, check if grace period is valid
    if (findUser.deletionScheduledAt) {
      const now = new Date();
      const deletionDate = new Date(findUser.deletionScheduledAt);

      if (now > deletionDate) {
         throw new NotFoundError({
          message: "Conta excluída permanentemente.",
        });
      }

      // Reactivate account
      await UserModuleModel.updateOne(
        { _id: findUser._id },
        {
          $set: {
            isActive: true,
            deletionScheduledAt: null
          }
        }
      );

      // Update local user object for password verification
      findUser.isActive = true;
      findUser.deletionScheduledAt = null;
    }

    if(auth === UserAuthOption.DEFAULT) {
      const checkPassword = await HashHelper.passwordVerify(findUser.password, data.password);

      if (!checkPassword) {
        throw new BadRequestError({
          message: "Email ou senha incorreta!",
        });
      }
    }

    const payload: Object = {
      id: findUser._id,
    };

    const config: jwt.SignOptions = {
      expiresIn: environment.jwtExpiresIn as any,
    };

    const token = jwt.sign(payload, environment.jwtSecret, config);
    const refreshToken = crypto.randomBytes(64).toString("hex");
    const refreshTokenHash = await HashHelper.passwordHash(refreshToken);

    await AuthModuleModel.updateMany(
      {
        userId: findUser._id,
        isActive: true,
      },
      { $set: { isActive: false, isValid: false } }
    ).lean();

    await AuthModuleModel.create({
      userId: findUser._id,
      ip: data.ip,
      userAgent: data.userAgent,
      refreshToken: refreshTokenHash,
      expiresAt: environment.refreshTokenExpiresIn,
    });

    return {
      message: "Login realizado com sucesso!",
      success: true,
      data: {
        token,
        refreshToken,
      },
    };
  }
}
