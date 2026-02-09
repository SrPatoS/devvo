import { BetaTestModuleModel } from "../beta-test-module.schema.ts";
import type { BetaTestExampleValidation } from "../beta-test-module.validation.ts";

export class BetaTestModuleCreateUseCase {
  async handle(data: BetaTestExampleValidation) {
    await BetaTestModuleModel.updateOne(
      {
        email: data.email,
      },
      {
        email: data.email,
      },
      {
        upsert: true,
      }
    ).exec();
  }
}
