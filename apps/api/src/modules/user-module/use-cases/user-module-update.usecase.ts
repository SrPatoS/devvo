import type { UpdateUserInput } from "../user-module.validation.ts";
import { UserModuleModel } from "../user-module.schema.ts";
import type { ApiResponse } from "../../../application/api/application.api.ts";
import { NotFoundError } from "../../../application/error/application.error.ts";

export class UserModuleUpdateUseCase {
  async handle(id: string, data: UpdateUserInput): Promise<ApiResponse> {
    const find = await UserModuleModel.findOne({
      _id: id,
      isActive: true,
    });

    if (!find) {
      throw new NotFoundError({
        message: "Usuário não encontrado!",
      });
    }

    await UserModuleModel.updateOne({ _id: id }, { $set: data });

    return {
      message: "Usuário atualizado com sucesso!",
      success: true,
    };
  }
}
