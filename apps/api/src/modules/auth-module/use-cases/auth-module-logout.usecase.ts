import type { ApiResponse } from "../../../application/api/application.api.ts";
import { HashHelper } from "../../../application/helper/hash.helper.ts";
import { AuthModuleModel } from "../auth-module.schema.ts";

export class AuthModuleLogoutUseCase {
  async handle(userId: string, refreshToken: string): Promise<ApiResponse> {
    const tokenRecord = await AuthModuleModel.findOne({
      userId,
      isValid: true,
    });

    if (!tokenRecord) {
      return { success: true, message: "Logout realizado", data: null };
    }

    const isValid = await HashHelper.passwordVerify(
      tokenRecord.refreshToken,
      refreshToken
    );

    if (isValid) {
      tokenRecord.isValid = false;
      await tokenRecord.save();
    }

    return {
      success: true,
      message: "Logout realizado com sucesso",
      data: null,
    };
  }
}
