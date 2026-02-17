import { NewsletterModuleModel } from "../newsletter-module.schema.ts";

interface SubscribeData {
  email: string;
}

export class NewsletterSubscribeUseCase {
  async execute(data: SubscribeData): Promise<{ message: string }> {
    const { email } = data;

    // Check if already subscribed
    const existingSubscriber = await NewsletterModuleModel.findOne({ email });

    if (existingSubscriber) {
      if (existingSubscriber.active) {
        throw new Error("Este email já está cadastrado");
      } else {
        // Reactivate subscription
        existingSubscriber.active = true;
        existingSubscriber.subscribedAt = new Date();
        await existingSubscriber.save();
        return { message: "Inscrição reativada com sucesso!" };
      }
    }

    // Create new subscriber
    await NewsletterModuleModel.create({
      email,
      subscribedAt: new Date(),
      active: true,
    });

    return { message: "Inscrição realizada com sucesso!" };
  }
}
