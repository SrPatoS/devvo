import { UserModuleModel } from "../../user-module/user-module.schema.ts";
import { UserProgressionModuleModel } from "../user-progression-module.schema.ts";

export class UserProgressionModuleCreateUseCase {
  async handle(date: Date, userId: string) {
    const user = await UserModuleModel.findOne({
      _id: userId,
    }).exec();

    const today = new Date();
    today.setHours(12, 0, 0, 0);

    if (
      date.getDate() !== today.getDate() ||
      date.getMonth() !== today.getMonth() ||
      date.getFullYear() !== today.getFullYear()
    ) {
      return;
    }

    if (!user) {
      throw new Error("User not found");
    }

    const { _id, ...userData } = user.toObject();

    await UserProgressionModuleModel.updateOne(
      {
        userId: userId,
        date: today,
      },
      {
        $set: userData,
      },
      {
        upsert: true,
      }
    ).exec();
  }
}
