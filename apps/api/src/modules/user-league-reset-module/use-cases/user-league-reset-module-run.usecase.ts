import { RabbitmqProvider } from "../../../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../../../queue-name.enum.ts";
import { PracticeResultModuleModel } from "../../practice-result-module/practice-result-module.schema.ts";

export class UserLeagueResetModuleRunUseCase {
  async handle() {
    const cursor = PracticeResultModuleModel.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: "$userId" } },
    ]).cursor({ batchSize: 100 });

    const parallelLimit = 10;
    let batch: any[] = [];

    for await (const item of cursor) {
      batch.push(item);
      if (batch.length === parallelLimit) {
        await Promise.all(
          batch.map((u) =>
            RabbitmqProvider.addQueue(QueueName.USER_SET_LEAGUE, u._id)
          )
        );
        batch = [];
      }
    }

    if (batch.length > 0) {
      await Promise.all(
        batch.map((u) =>
          RabbitmqProvider.addQueue(QueueName.USER_SET_LEAGUE, u._id)
        )
      );
    }
  }
}
