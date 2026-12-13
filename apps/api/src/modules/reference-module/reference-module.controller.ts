import type { Context } from "hono";
import { DifficultyModuleModel } from "../difficulty-module/difficulty-module.schema.ts";
import { LanguageModuleModel } from "../language-module/language-module.schema.ts";

export class ReferenceModuleController {
  async getReferences(c: Context) {
    const existingDifficulties = await DifficultyModuleModel.find({
      isActive: true,
    }).lean();

    let difficulties = existingDifficulties
      .sort((a, b) => a.order - b.order)
      .map((d) => ({
        id: d.id,
        title: d.title,
        description: d.description,
        icon: d.icon,
        color: d.color,
      }));

    const existingLanguages = await LanguageModuleModel.find({
      isActive: true,
    }).lean();

    let languages = existingLanguages.map((l) => ({
      id: l._id,
      name: l.name,
      color: l.color,
      icon: l.icon,
      difficultyLevels: l.difficultyLevels,
    }));

    return c.json({
      difficulties,
      languages,
    });
  }
}
