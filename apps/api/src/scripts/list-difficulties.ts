import { DifficultyModuleModel } from "../modules/difficulty-module/difficulty-module.schema.ts";

async function listDifficulties() {
  const difficulties = await DifficultyModuleModel.find({});
  console.log("Existing Difficulties:");
  difficulties.forEach(d => {
    console.log(`${d.title}: ${d.id} (_id: ${d._id})`);
  });
  process.exit(0);
}

listDifficulties();
