import { RabbitmqProvider } from "../../../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../../../queue.ts";
import { PracticeResultModuleModel } from "../../practice-result-module/practice-result-module.schema.ts";

export class UserLeagueResetModuleRunUseCase {
  async handle() {
    const cursor = PracticeResultModuleModel.aggregate([
      { $match: { isActive: true } },
      { $group: { _id: "$userId" } },
    ]).cursor({ batchSize: 100 });

    for await (const item of cursor) {
      await RabbitmqProvider.addQueue(QueueName.USER_SET_LEAGUE, item._id);
    }
  }
}
