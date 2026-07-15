import amqp from "amqplib";
import type { Channel, ChannelModel } from "amqplib";
import { environment } from "../../environment.ts";
import { logger } from "../../logger.ts";
import { queueList } from "../../queue.ts";
import { QueueName } from "../../queue-name.enum.ts";
import type { IProvider } from "../provider.ts";

export interface IQueue {
  name: QueueName;
  delayToNextProcessMs: number;
  batchSize: number;
  consumer: (date: Date, payload: any) => Promise<void>;
  retryOnFail?: boolean;
}

export class RabbitmqProvider implements IProvider {
  static instance: RabbitmqProvider;

  private conn: ChannelModel | null = null;
  private channel: Channel | null = null;

  async awake() {
    this.conn = await amqp.connect(environment.rabbitURI);
    this.channel = await this.conn.createChannel();

    for (const queue of queueList) {
      await this.channel.assertQueue(queue.name, { durable: true });

      if (environment.runQueueConsumers) {
        this.channel.prefetch(queue.batchSize);

        this.channel.consume(queue.name, async (msg) => {
          if (!msg) return;

          const payload = JSON.parse(msg.content.toString());
          const date = new Date();
          date.setHours(12, 0, 0, 0);

          try {
            await queue.consumer(date, payload);
            this.channel!.ack(msg);
          } catch (err) {
            logger.error(`[${queue.name}] Erro on queue consumer: ${err}`);
            if (queue.retryOnFail) {
              this.channel!.nack(msg, false, true);
            } else {
              this.channel!.ack(msg);
            }
          }

          if (queue.delayToNextProcessMs > 0) {
            await new Promise((resolve) =>
              setTimeout(resolve, queue.delayToNextProcessMs)
            );
          }
        });
      }
    }

    RabbitmqProvider.instance = this;

    if (environment.runQueueConsumers) {
      logger.info("RabbitMQ connected with consumers ENABLED");
    } else {
      logger.info("RabbitMQ connected with consumers DISABLED (Producer only mode)");
    }
  }

  getChannel() {
    if (!this.channel) throw new Error("RabbitMQ channel não iniciado.");
    return this.channel;
  }

  async destroy() {
    await this.channel?.close();
  }

  async add(queueName: QueueName, payload: Record<string, any>) {
    if (!this.channel) throw new Error("RabbitMQ not initialized.");

    await this.channel.assertQueue(queueName, { durable: true });

    this.channel.sendToQueue(queueName, Buffer.from(JSON.stringify(payload)), {
      persistent: true,
    });
  }

  static async addQueue(queueName: QueueName, payload: any) {
    if (environment.isTest) return;
    if (!RabbitmqProvider.instance) {
      logger.error("RabbitMQ instance empty.");
    }
    await RabbitmqProvider.instance.add(queueName, payload);
  }
}
