import type { ApiResponse } from "../../../application/api/application.api.ts";
import { R2Provider } from "../../../providers/r2/r2.provider.ts";

export class UserGetUploadAvatarUrlUseCase {
  private r2Provider: R2Provider;

  constructor() {
    this.r2Provider = new R2Provider();
  }

  async handle(userId: string, contentType: string): Promise<ApiResponse> {
    const extension = contentType.split("/")[1] || "jpg";
    const key = `avatars/${userId}-${Date.now()}.${extension}`;
    
    const uploadUrl = await this.r2Provider.getUploadUrl(key, contentType);
    const publicUrl = this.r2Provider.getPublicUrl(key);

    return {
      success: true,
      data: {
        uploadUrl,
        publicUrl,
        key,
      },
    };
  }
}
