import type { AuthRefreshValidation } from "../auth-module.validation.ts";
import type { ApiResponse } from "../../../application/api/application.api.ts";
import { AuthModuleModel } from "../auth-module.schema.ts";
import { environment } from "../../../environment.ts";
import argon2 from "argon2";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { BadRequestError } from "../../../application/error/application.error.ts";

export class AuthModuleRefreshTokenUseCase {
  async handle(data: AuthRefreshValidation): Promise<ApiResponse> {
    let userId: string;

    try {
      const payload = jwt.verify(
        data.expiredAccessToken,
        environment.jwtSecret
      ) as {
        id: string;
      };
      userId = payload.id;
    } catch (err: any) {
      if (err.name === "TokenExpiredError") {
        const payload = jwt.verify(
          data.expiredAccessToken,
          environment.jwtSecret,
          {
            ignoreExpiration: true,
          }
        ) as { id: string };
        userId = payload.id;
      } else {
        throw new BadRequestError({ message: "token inválido" });
      }
    }

    const tokenRecord = await AuthModuleModel.findOne({
      userId,
      isValid: true,
    });
    if (!tokenRecord)
      throw new BadRequestError({ message: "Refresh token inválido" });

    if (tokenRecord.expiresAt < new Date())
      throw new BadRequestError({ message: "Refresh token inválido" });

    const isValid = await argon2.verify(
      tokenRecord.refreshToken,
      data.refreshToken
    );
    if (!isValid)
      throw new BadRequestError({ message: "Refresh token inválido" });

    const newAccessToken = jwt.sign({ id: userId }, environment.jwtSecret, {
      expiresIn: environment.jwtExpiresIn as any,
    });

    const newRefreshToken = crypto.randomBytes(64).toString("hex");
    const newRefreshTokenHash = await argon2.hash(newRefreshToken);

    tokenRecord.isValid = false;
    await tokenRecord.save();

    await AuthModuleModel.create({
      userId,
      ip: data.ip,
      userAgent: data.userAgent,
      refreshToken: newRefreshTokenHash,
      expiresAt: environment.refreshTokenExpiresIn,
      isValid: true,
    });

    return {
      success: true,
      message: "Tokens renovados com sucesso",
      data: {
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
      },
    };
  }
}
