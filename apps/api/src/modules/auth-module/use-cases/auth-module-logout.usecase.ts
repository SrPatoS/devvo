import type { ApiResponse } from "../../../application/api/application.api.ts";
import { AuthModuleModel } from "../auth-module.schema.ts";

export class AuthModuleLogoutUseCase {
  async handle(userId: string): Promise<ApiResponse> {
    await AuthModuleModel.updateMany(
      { userId, isValid: true },
      { $set: { isValid: false } }
    );

    return {
      success: true,
      message: "Logout realizado com sucesso",
      data: null,
    };
  }
}
