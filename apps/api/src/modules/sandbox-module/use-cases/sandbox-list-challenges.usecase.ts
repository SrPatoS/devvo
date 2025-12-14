import { SandboxChallengeModel } from "../sandbox-challenge.schema.ts";
import { SandboxModuleCache } from "../sandbox-module.cache.ts";
import { SandboxProgressModel } from "../sandbox-progress.schema.ts";

export interface ListSandboxChallengesInput {
  language?: string;
  userId?: string;
}

export class SandboxListChallengesUseCase {
  private cache = new SandboxModuleCache();

  async execute(input: ListSandboxChallengesInput) {
    const language = input.language?.toLowerCase() || "all";
    let challenges: any[] = [];

    // Check cache
    const cached = await this.cache.getListChallenges(language);
    if (cached) {
      challenges = cached;
    } else {
      const query: any = {};
      if (input.language) {
        query.language = input.language.toLowerCase();
      }

      challenges = await SandboxChallengeModel.aggregate([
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
    }

    // Populate User Progress
    if (input.userId) {
      const ids = challenges.map((c: any) => c._id);
      const completionRecords = await SandboxProgressModel.find({
        userId: input.userId,
        challengeId: { $in: ids },
      });

      const completedSet = new Set(completionRecords.map((r) => r.challengeId.toString()));

      return challenges.map((challenge: any) => ({
        ...challenge,
        isCompleted: completedSet.has(challenge._id.toString()),
      }));
    }

    return challenges;
  }
}
