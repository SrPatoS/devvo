import type { ApiResponse } from "../../../application/api/application.api.ts";
import { UserModuleModel } from "../user-module.schema.ts";

export class UserPushTokenUpdateUseCase {
  async handle(userId: string, token: string): Promise<ApiResponse> {
    await UserModuleModel.updateOne(
      {
        _id: userId,
      },
      {
        $set: {
          pushToken: token,
        },
      }
    );

    return {
      success: true,
      message: "Push token updated successfully",
    };
  }
}
