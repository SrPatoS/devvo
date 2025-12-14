import { SandboxChallengeModel } from "../sandbox-challenge.schema.ts";
import { SandboxModuleCache } from "../sandbox-module.cache.ts";

export interface ListSandboxChallengesInput {
  language?: string;
}

export class SandboxListChallengesUseCase {
  private cache = new SandboxModuleCache();

  async execute(input: ListSandboxChallengesInput) {
    const language = input.language?.toLowerCase() || "all";

    // Check cache
    const cached = await this.cache.getListChallenges(language);
    if (cached) return cached;

    const query: any = {};
    if (input.language) {
      query.language = input.language.toLowerCase();
    }

    const challenges = await SandboxChallengeModel.aggregate([
      { $match: query },
      {
        $lookup: {
          from: "difficulty",
          localField: "difficultyId",
          foreignField: "_id",
          as: "difficulty",
        },
      },
      {
        $unwind: {
          path: "$difficulty",
          preserveNullAndEmptyArrays: true,
        },
      },
      { $sort: { points: 1 } },
    ]);

    // Set cache
    await this.cache.setListChallenges(language, challenges);

    return challenges;
  }
}
