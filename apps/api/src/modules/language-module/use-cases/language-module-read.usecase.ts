import type { ApiResponse } from "../../../application/api/application.api.ts";
import { LanguageModuleModel } from "../language-module.schema.ts";

export class LanguageModuleReadUseCase {
  async handle(): Promise<ApiResponse<any[]>> {
    const languages = await LanguageModuleModel.find({}).lean();

    return {
      message: "Idiomas listados com sucesso!",
      success: true,
      data: languages,
    };
  }
}
