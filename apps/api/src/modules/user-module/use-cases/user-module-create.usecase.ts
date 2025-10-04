import type { CreateUserInput } from "../user-module.validation.ts";
import type { ApiResponse } from "../../../application/api/application.api.ts";
import { UserModuleModel } from "../user-module.schema.ts";
import { ConflictError } from "../../../application/error/application.error.ts";
import argon2 from "argon2";

export class UserModuleCreateUseCase {
  async handle(data: CreateUserInput): Promise<ApiResponse> {
    const check = await UserModuleModel.findOne({
      email: data.email,
      isActive: true,
    }).lean();

    if (check) {
      throw new ConflictError({
        message: "Parece que já existe um usuário com esse email!",
      });
    }

    const hash = await argon2.hash(data.password, {
      type: argon2.argon2id,
      memoryCost: 65536,
      timeCost: 3,
      parallelism: 1,
    });

    const checkDisabled = await UserModuleModel.findOne({
      email: data.email,
      isActive: false,
    }).lean();

    const payload = {
      ...data,
      password: hash,
      isActive: true,
    };

    checkDisabled
      ? await UserModuleModel.updateOne(
          { email: data.email },
          { $set: payload }
        )
      : await UserModuleModel.create(payload);

    return {
      message: "Usuário criado com sucesso!",
      success: true,
    };
  }
}
