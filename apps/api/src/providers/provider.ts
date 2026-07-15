import { DragonflyDbProvider } from "./dragonflydb/dragonflydb.provider.ts";
import { MongodbProvider } from "./mongodb/mongodb.provider.ts";
import { RabbitmqProvider } from "./rabbitmq/rabbitmq.provider.ts";
import { environment } from "../environment.ts";

export interface IProvider {
  awake: () => Promise<void> | void;
  destroy: () => Promise<void> | void;
}

export const providers: IProvider[] = environment.isTest
  ? [new MongodbProvider()]
  : [new DragonflyDbProvider(), new MongodbProvider(), new RabbitmqProvider()];
