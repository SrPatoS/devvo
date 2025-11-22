import { OAuth2Client } from "google-auth-library";
import type { ApiResponse } from "../../../application/api/application.api.ts";
import { environment } from "../../../environment.ts";
import {
  UserAuthOption,
  UserModuleModel,
} from "../../user-module/user-module.schema.ts";
import { AuthModuleLoginUseCase } from "./auth-module-login.usecase.ts";

export class AuthModuleGoogleUseCase {
  private readonly authModuleLoginUseCase: AuthModuleLoginUseCase;
  constructor() {
    this.authModuleLoginUseCase = new AuthModuleLoginUseCase();
  }
  async handle(
    token: string,
    ip: string,
    userAgent: string
  ): Promise<ApiResponse> {
    const client = new OAuth2Client(
      `${environment.googleAuthWebId}.apps.googleusercontent.com`
    );

    const ticket = await client.verifyIdToken({
      idToken: token,
    });

    const payload = ticket.getPayload();

    if (!payload) {
      return {
        success: false,
        message: "Token inválido",
        data: {},
      };
    }

    // Generate DiceBear avatar URL
    const avatarUrl = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(payload.name!)}&backgroundColor=7F5AF0`;

    await UserModuleModel.updateOne(
      {
        email: payload.email!,
      },
      {
        $set: {
          name: payload.name!,
          profilePicture: avatarUrl,
          auth: "google",
          isActive: true,
          deletionScheduledAt: null,
        },
      },
      { upsert: true }
    );

    return await this.authModuleLoginUseCase.handle(
      {
        password: "",
        email: payload.email!,
        ip: ip,
        userAgent: userAgent,
      },
      UserAuthOption.GOOGLE
    );
  }
}
