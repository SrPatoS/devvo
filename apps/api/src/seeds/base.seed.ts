import { userLevelSeed } from "./user-level.seed";
import { leagueSeed } from "./league.seed";
import { privacyTermsSeed } from "./privacy-terms.seed";
import { seasonSeed } from "./league-season.seed";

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
}