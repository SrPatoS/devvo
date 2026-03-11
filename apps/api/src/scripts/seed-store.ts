import { StoreModuleModel, StoreItemType } from "../modules/store-module/store-module.schema.ts";
import { MongodbProvider } from "../providers/mongodb/mongodb.provider.ts";

const items = [
  {
    _id: "67cedb9409893d56d95368a5",
    title: "Tema Dracula",
    description: "O tema clássico para os amantes do dark mode e cores vibrantes.",
    price: 500,
    type: StoreItemType.THEME,
    icon: "palette",
    metadata: {
      primary: "#BD93F9",
      background: "#282A36",
      card: "#44475A",
      text: "#F8F8F2",
    },
  },
  {
    _id: "67cedb9409893d56d95368a6",
    title: "Tema Monokai",
    description: "Um clássico das IDEs, focado em contraste e legibilidade.",
    price: 500,
    type: StoreItemType.THEME,
    icon: "palette",
    metadata: {
      primary: "#A6E22E",
      background: "#272822",
      card: "#3E3D32",
      text: "#F8F8F2",
    },
  },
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
    await StoreModuleModel.findOneAndUpdate(
      { title: item.title },
      { $set: item },
      { upsert: true, new: true }
    );
    console.log(`✅ Item seeded: ${item.title}`);
  }

  await mongo.destroy();
  console.log("Seed finalizado!");
  process.exit(0);
}

seed().catch(console.error);
