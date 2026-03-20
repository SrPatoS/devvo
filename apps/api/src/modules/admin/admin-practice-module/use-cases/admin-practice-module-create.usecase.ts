import type { ApiResponse } from "../../../../application/api/application.api.ts";
import { PracticeModuleModel, type PracticeModule } from "../../../practice-module/practice-module.schema.ts";
import type { AdminPracticeCreatePayload } from "../admin-practice-module.validation.ts";

export class AdminPracticeModuleCreateUseCase {
  async handle(data: AdminPracticeCreatePayload): Promise<ApiResponse<PracticeModule>> {
    const practice = await PracticeModuleModel.create(data);
    return {
      message: "Prática criada com sucesso!",
      success: true,
      data: practice.toObject(),
    };
  }
}
