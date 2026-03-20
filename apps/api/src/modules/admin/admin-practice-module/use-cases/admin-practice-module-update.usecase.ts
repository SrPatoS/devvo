import type { ApiResponse } from "../../../../application/api/application.api.ts";
import { PracticeModuleModel, type PracticeModule } from "../../../practice-module/practice-module.schema.ts";
import { NotFoundError } from "../../../../application/error/application.error.ts";
import type { AdminPracticeUpdatePayload } from "../admin-practice-module.validation.ts";

export class AdminPracticeModuleUpdateUseCase {
  async handle(id: string, data: AdminPracticeUpdatePayload): Promise<ApiResponse<PracticeModule>> {
    const practice = await PracticeModuleModel.findByIdAndUpdate(id, data, { new: true });
    if (!practice) throw new NotFoundError({ message: "Prática não encontrada." });
    return {
      message: "Prática atualizada com sucesso!",
      success: true,
      data: practice.toObject(),
    };
  }
}
