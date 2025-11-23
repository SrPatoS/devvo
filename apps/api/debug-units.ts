
import mongoose from "mongoose";
import { UserModuleModel } from "./src/modules/user-module/user-module.schema.ts";
import { UnitModuleModel } from "./src/modules/unit-module/unit-module.schema.ts";
import { environment } from "./src/environment.ts";

async function debugUnits() {
  console.log("Connecting to:", environment.mongoURI);
  console.log("DB Name:", environment.dbName);
  await mongoose.connect(environment.mongoURI);

  const collections = await mongoose.connection.db?.listCollections().toArray();
  if (!collections) {
    console.log("No collections found or db undefined");
    return;
  }
  console.log("Collections:", collections.map(c => c.name));

  const userCount = await UserModuleModel.countDocuments();
  const unitCount = await UnitModuleModel.countDocuments();
  console.log("User count:", userCount);
  console.log("Unit count:", unitCount);

  const user = await UserModuleModel.findOne(); // Get ANY user

  if (!user) {
    console.log("User not found");
    const allUsers = await UserModuleModel.find();
    console.log("Available users:", allUsers.map(u => u.email));
    return;
  }

  console.log("User:", user.email);
  console.log("Interested Languages:", user.interestedLanguages);
  console.log("Difficulty:", user.difficultyLevel);

  const units = await UnitModuleModel.find({
    difficultyLevel: user.difficultyLevel,
    language: { $in: user.interestedLanguages }
  }).sort({ order: 1 });

  console.log("\nUnits found:");
  units.forEach(u => {
    console.log(`- [${u.language}] ${u.title} (Order: ${u.order}, Prereq: ${u.prerequisiteUnitId})`);
  });

  await mongoose.disconnect();
}

debugUnits();
