import { StoreModuleModel, StoreItemType } from "../modules/store-module/store-module.schema.ts";
import { MongodbProvider } from "../providers/mongodb/mongodb.provider.ts";

async function checkIds() {
  const mongo = new MongodbProvider();
  await mongo.awake();
  
  const themes = await StoreModuleModel.find({ type: StoreItemType.THEME });
  console.log("TEMAS ENCONTRADOS:");
  themes.forEach(t => {
    console.log(`- ${t.title}: ${t._id}`);
  });

  await mongo.destroy();
  process.exit(0);
}

checkIds().catch(console.error);
