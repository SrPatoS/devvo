import { UserModuleCache } from "../modules/user-module/user-module.cache.ts";
import { MongodbProvider } from "../providers/mongodb/mongodb.provider.ts";

async function clearCache() {
  const cache = new UserModuleCache();
  // We can't easily clear all with current helper, but we can clear specific if we have ID.
  // Or just wait 5 mins.
  // Actually, I'll just change the cache key prefix or similar? No.
  
  console.log("Aguarde o cache de 5 minutos expirar ou faça um reload forçado.");
}

clearCache().catch(console.error);
