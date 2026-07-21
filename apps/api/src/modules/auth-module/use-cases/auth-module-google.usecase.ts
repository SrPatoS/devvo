import { OAuth2Client } from "google-auth-library";
import type { ApiResponse } from "../../../application/api/application.api.ts";
import { environment } from "../../../environment.ts";
import {
  UserAuthOption,
  UserModuleModel,
} from "../../user-module/user-module.schema.ts";
import { AuthModuleLoginUseCase } from "./auth-module-login.usecase.ts";
import { UserModuleCache } from "../../user-module/user-module.cache.ts";

export class AuthModuleGoogleUseCase {
  private readonly authModuleLoginUseCase: AuthModuleLoginUseCase;
  private readonly userModuleCache: UserModuleCache;

  constructor() {
    this.authModuleLoginUseCase = new AuthModuleLoginUseCase();
    this.userModuleCache = new UserModuleCache();
  }

  async handle(
    credentials: { token?: string; accessToken?: string },
    ip: string,
    userAgent: string,
    device?: { model?: string; os?: string; osVersion?: string }
  ): Promise<ApiResponse> {
    const clientId = `${environment.googleAuthWebId}.apps.googleusercontent.com`;
    const client = new OAuth2Client(clientId);
    let payload: { email?: string; name?: string } | undefined;

    if (credentials.token) {
      const ticket = await client.verifyIdToken({ idToken: credentials.token, audience: clientId });
      payload = ticket.getPayload();
    } else if (credentials.accessToken) {
      const tokenInfo = await client.getTokenInfo(credentials.accessToken);
      if (tokenInfo.aud !== clientId) {
        return { success: false, message: "Token do Google inválido", data: {} };
      }
      const response = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: { Authorization: `Bearer ${credentials.accessToken}` },
      });
      if (!response.ok) return { success: false, message: "Não foi possível validar a conta Google", data: {} };
      payload = await response.json() as { email?: string; name?: string };
    }

    if (!payload) {
      return {
        success: false,
        message: "Token inválido",
        data: {},
      };
    }

    // Generate DiceBear avatar URL
    const avatarUrl = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(payload.name!)}&backgroundColor=7F5AF0`;

    const result = await UserModuleModel.updateOne(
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

    // Invalidate profile cache if user was updated (not newly created)
    if (result.matchedCount > 0) {
      try {
        const user = await UserModuleModel.findOne({ email: payload.email! });
        if (user) {
          await this.userModuleCache.delete(`profile:${user._id.toString()}`);
        }
      } catch (error) {
        console.error("Error invalidating profile cache:", error);
      }
    }

    const loginResult = await this.authModuleLoginUseCase.handle(
      {
        password: "",
        email: payload.email!,
        ip: ip,
        userAgent: userAgent,
        device: device,
      },
      UserAuthOption.GOOGLE
    );

    // Check if user needs onboarding (new user OR missing preferences)
    const userAfterLogin = await UserModuleModel.findOne({ email: payload.email! });
    const needsOnboarding =
      !userAfterLogin?.difficultyLevel ||
      !userAfterLogin?.interestedLanguages ||
      userAfterLogin.interestedLanguages.length === 0;

    if (needsOnboarding && loginResult.data) {
      return {
        ...loginResult,
        data: {
          ...loginResult.data,
          needsOnboarding: true,
        },
      };
    }

    return loginResult;
  }
}
