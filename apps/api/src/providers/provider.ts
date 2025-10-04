import { MongodbProvider } from "./mongodb/mongodb.provider.ts";
import { DragonflyDbProvider } from "./dragonflydb/dragonflydb.provider.ts";

export interface IProvider {
  awake: () => Promise<void> | void;
  destroy: () => Promise<void> | void;
}

export const providers: IProvider[] = [
  new MongodbProvider(),
  new DragonflyDbProvider(),
];
