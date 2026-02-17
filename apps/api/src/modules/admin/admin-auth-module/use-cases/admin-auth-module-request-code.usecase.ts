import type { ApiResponse } from "../../../../application/api/application.api.ts";
import {
  BadRequestError,
  NotFoundError,
} from "../../../../application/error/application.error.ts";
import { UserModuleModel } from "../../../../modules/app/user-module/user-module.schema.ts";
import { CacheTTL } from "../../../../providers/dragonflydb/dragonflydb.base.ts";
import { NodemailerProvider } from "../../../../providers/nodemailer/nodemailer.provider.ts";
import { AdminAuthModuleCache } from "../admin-auth-module.cache.ts";
import { AdminAuthModuleModel } from "../admin-auth-module.schema.ts";
import type { AdminAuthRequestCodePayload } from "../admin-auth-module.validation.ts";

export class AdminAuthModuleRequestCodeUseCase {
  private cache = new AdminAuthModuleCache();
  private mailProvider = new NodemailerProvider();

  async handle(data: AdminAuthRequestCodePayload): Promise<ApiResponse<null>> {
    const user = await UserModuleModel.findOne({
      email: data.email,
      isActive: true,
    }).lean();

    if (!user) {
      throw new NotFoundError({
        message: "Usuário não encontrado!",
      });
    }

    const isAdmin = await AdminAuthModuleModel.findOne({
      userId: user._id,
      isActive: true,
    }).lean();

    if (!isAdmin) {
      throw new BadRequestError({
        message: "Acesso negado. Usuário não é um administrador.",
      });
    }

    const code = Math.floor(100000 + Math.random() * 900000).toString();

    await this.cache.set(`login-code:${data.email}`, code, CacheTTL.MEDIUM);

    await this.mailProvider.sendEmail(
      data.email,
      "Código de Acesso Admin - Devvo",
      `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
        <h2 style="color: #333;">Acesso ao Painel Admin</h2>
        <p>Olá, ${user.name}!</p>
        <p>Seu código de verificação para o painel administrativo é:</p>
        <div style="background-color: #f4f4f4; padding: 15px; text-align: center; font-size: 24px; font-weight: bold; border-radius: 4px; margin: 20px 0; letter-spacing: 5px;">
          ${code}
        </div>
        <p>Este código expira em 5 minutos.</p>
        <p>Se você não solicitou este código, por favor ignore este email.</p>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;">
        <p style="font-size: 12px; color: #777; text-align: center;">Devvo - Admin Secure Access</p>
      </div>
      `
    );

    return {
      message: "Código enviado com sucesso!",
      success: true,
      data: null,
    };
  }
}
