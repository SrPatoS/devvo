import type { ApiResponse } from "../../../../application/api/application.api.ts";
import type { AdminUnitUpdatePayload } from "../admin-unit-module.validation.ts";
import { UnitModuleModel, type UnitModule } from "../../../unit-module/unit-module.schema.ts";
import { NotFoundError } from "../../../../application/error/application.error.ts";

export class AdminUnitModuleUpdateUseCase {
  async handle(id: string, data: AdminUnitUpdatePayload): Promise<ApiResponse<UnitModule>> {
    const unit = await UnitModuleModel.findById(id);

    if (!unit) {
      throw new NotFoundError({ message: "Unidade não encontrada." });
    }

    Object.assign(unit, data);
    await unit.save();

    return {
      message: "Unidade atualizada com sucesso!",
      success: true,
      data: unit.toObject(),
    };
  }
}
