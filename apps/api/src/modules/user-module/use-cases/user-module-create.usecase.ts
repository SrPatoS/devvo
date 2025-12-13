import crypto from "crypto";
import jwt from "jsonwebtoken";
import type { ApiResponse } from "../../../application/api/application.api.ts";
import { ConflictError } from "../../../application/error/application.error.ts";
import { HashHelper } from "../../../application/helper/hash.helper.ts";
import { QueryHelper } from "../../../application/helper/query.helper.ts";
import { environment } from "../../../environment.ts";
import { AuthModuleModel } from "../../auth-module/auth-module.schema.ts";
import { UserLevelModuleModel } from "../../user-level-module/user-level-module.schema.ts";
import { UserModuleModel } from "../user-module.schema.ts";
import type { CreateUserInput } from "../user-module.validation.ts";

export class UserModuleCreateUseCase {
  async handle(
    data: CreateUserInput,
    ip: string,
    userAgent: string
  ): Promise<ApiResponse> {
    const check = await UserModuleModel.findOne({
      email: data.email,
      isActive: true,
    }).lean();

    if (check) {
      throw new ConflictError({
        message: "Parece que já existe um usuário com esse email!",
      });
    }

    const hash = await HashHelper.passwordHash(data.password);

    const checkDisabled = await UserModuleModel.findOne({
      email: data.email,
      isActive: false,
    }).lean();

    // Generate DiceBear avatar URL
    const avatarUrl = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(data.name)}&backgroundColor=7F5AF0`;

    const payload: any = {
      ...data,
      password: hash,
      isActive: true,
      profilePicture: avatarUrl,
    };

    // Get level 1 data
    const level1 = await UserLevelModuleModel.findOne({ level: 1 }).lean();

    if (level1) {
      payload.levelId = level1._id.toString();
      payload.levelTitle = level1.title;
    }

    let user;

    if (checkDisabled) {
      await UserModuleModel.updateOne({ email: data.email }, { $set: payload });
      user = checkDisabled;
    } else {
      user = await UserModuleModel.create(payload);
    }

    // Auto-login logic
    const tokenPayload: Object = {
      id: user._id,
    };

    const config: jwt.SignOptions = {
      expiresIn: environment.jwtExpiresIn as any,
    };

    const token = jwt.sign(tokenPayload, environment.jwtSecret, config);
    const refreshToken = crypto.randomBytes(64).toString("hex");
    const refreshTokenHash = await HashHelper.passwordHash(refreshToken);

    await AuthModuleModel.create({
      userId: user._id,
      ip: ip,
      userAgent: userAgent,
      refreshToken: refreshTokenHash,
      expiresAt: QueryHelper.getRefreshTokenExpiryDate(),
    });

    return {
      message: "Usuário criado com sucesso!",
      success: true,
      data: {
        token,
        refreshToken,
      },
    };
  }
}
