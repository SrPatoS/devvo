import { StoreModuleModel, StoreItemType } from "../modules/store-module/store-module.schema.ts";
import { MongodbProvider } from "../providers/mongodb/mongodb.provider.ts";
import { storeThemeItems } from "../seeds/store-theme-metadata.seed.ts";

const items = [
  ...storeThemeItems,
  {
    title: "Recarga de Vida",
    description: "Recupere instantaneamente todos os seus corações.",
    price: 150,
    type: StoreItemType.CONSUMABLE,
    icon: "heart",
    metadata: {
      effect: "REFILL_HEARTS",
    },
  },
  {
    title: "Protetor de Ímpeto",
    description: "Não perca sua ofensiva se esquecer de praticar por um dia.",
    price: 400,
    type: StoreItemType.CONSUMABLE,
    icon: "shield-check",
    metadata: {
      effect: "STREAK_FREEZE",
    },
  },
];

async function seed() {
  const mongo = new MongodbProvider();
  await mongo.awake();
  console.log("Conectado ao MongoDB para seed da loja...");

  for (const item of items) {
    const { _id, ...itemData } = item as any;

    await StoreModuleModel.findOneAndUpdate(
      { title: item.title },
      {
        $set: itemData,
        ...(_id ? { $setOnInsert: { _id } } : {}),
      },
      { upsert: true, new: true }
    );
    console.log(`✅ Item seeded: ${item.title}`);
  }

  await mongo.destroy();
  console.log("Seed finalizado!");
  process.exit(0);
}

seed().catch(console.error);
