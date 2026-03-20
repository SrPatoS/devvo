import type { ApiResponse } from "../../../../application/api/application.api.ts";
import { PracticeModuleModel, type PracticeModule } from "../../../practice-module/practice-module.schema.ts";
import { NotFoundError } from "../../../../application/error/application.error.ts";

export class AdminPracticeModuleDeleteUseCase {
  async handle(id: string): Promise<ApiResponse<PracticeModule>> {
    const practice = await PracticeModuleModel.findById(id);
    if (!practice) throw new NotFoundError({ message: "Prática não encontrada." });
    await practice.deleteOne();
    return {
      message: "Prática excluída com sucesso!",
      success: true,
      data: practice.toObject(),
    };
  }
}
