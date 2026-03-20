import type { ApiResponse } from "../../../../application/api/application.api.ts";
import type { AdminUnitCreatePayload } from "../admin-unit-module.validation.ts";
import { UnitModuleModel, type UnitModule } from "../../../unit-module/unit-module.schema.ts";

export class AdminUnitModuleCreateUseCase {
  async handle(data: AdminUnitCreatePayload): Promise<ApiResponse<UnitModule>> {
    const unit = new UnitModuleModel({
      ...data,
      prerequisiteUnitId: data.prerequisiteUnitId || null,
      description: data.description || "",
      isActive: data.isActive !== undefined ? data.isActive : true,
      isDeleted: false,
    });

    await unit.save();

    return {
      message: "Unidade criada com sucesso!",
      success: true,
      data: unit.toObject(),
    };
  }
}
