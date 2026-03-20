import type { ApiResponse } from "../../../../application/api/application.api.ts";
import { UnitModuleModel, type UnitModule } from "../../../unit-module/unit-module.schema.ts";
import { NotFoundError } from "../../../../application/error/application.error.ts";

export class AdminUnitModuleDeleteUseCase {
  async handle(id: string): Promise<ApiResponse<UnitModule>> {
    const unit = await UnitModuleModel.findById(id);

    if (!unit) {
      throw new NotFoundError({ message: "Unidade não encontrada." });
    }

    // Desanexa todos os filhos que tinham esta unidade como pré-requisito
    // Eles passam a ser raízes (sem pré-requisito) em vez de ficarem órfãos
    await UnitModuleModel.updateMany(
      { prerequisiteUnitId: id },
      { $unset: { prerequisiteUnitId: "" } }
    );

    await unit.deleteOne();

    return {
      message: "Unidade deletada com sucesso! Os filhos foram promovidos a raízes.",
      success: true,
      data: unit.toObject(),
    };
  }
}
