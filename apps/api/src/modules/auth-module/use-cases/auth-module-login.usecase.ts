import type { AuthLoginValidation } from "../auth-module.validation.ts";
import { UserAuthOption, type UserModule, UserModuleModel, } from "../../user-module/user-module.schema.ts";
import { BadRequestError, NotFoundError, } from "../../../application/error/application.error.ts";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import { environment } from "../../../environment.ts";
import type { ApiResponse } from "../../../application/api/application.api.ts";
import crypto from "crypto";
import { AuthModuleModel } from "../auth-module.schema.ts";

export class AuthModuleLoginUseCase {
  async handle(data: AuthLoginValidation, auth: UserAuthOption = UserAuthOption.DEFAULT): Promise<ApiResponse> {
    const findUser = <UserModule>await UserModuleModel.findOne({
      email: data.email,
      isActive: true,
    }).lean();

    if (!findUser) {
      throw new NotFoundError({
        message: "Email ou senha incorreta!",
      });
    }

    if(auth === UserAuthOption.DEFAULT) {
      const checkPassword = await argon2.verify(findUser.password, data.password);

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
    const refreshTokenHash = await argon2.hash(refreshToken);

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
