import { userLevelSeed } from "./user-level.seed";
import { leagueSeed } from "./league.seed";
import { privacyTermsSeed } from "./privacy-terms.seed";
import { seasonSeed } from "./league-season.seed";
import { languageSeed } from "./language.seed";
import { difficultySeed } from "./difficulty.seed";


export async function baseSeed() {
  console.log("🌱 Starting base seeds...");

  console.log("📊 Seeding user levels...");
  await userLevelSeed();

  console.log("🏆 Seeding leagues...");
  await leagueSeed();

  console.log("📅 Seeding league season...");
  await seasonSeed();

  console.log("📜 Seeding privacy and terms...");
  await privacyTermsSeed();

  console.log(" Seeding languages...");
  await languageSeed();

  console.log("📊 Seeding difficulties...");
  await difficultySeed();
}