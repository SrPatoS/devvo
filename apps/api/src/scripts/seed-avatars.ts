import { MongodbProvider } from "../providers/mongodb/mongodb.provider.ts";
import { UserModuleModel } from "../modules/user-module/user-module.schema.ts";
import { logger } from "../logger.ts";

async function run() {
  try {
    logger.info("Iniciando seed de avatares...");
    
    // Conecta ao banco
    const mongodb = new MongodbProvider();
    await mongodb.awake();
    
    const users = await UserModuleModel.find({});
    logger.info(`Encontrados ${users.length} usuários para atualizar.`);

    let updatedCount = 0;
    
    for (const user of users) {
      const type = Math.random() > 0.5 ? "avataaars" : "bottts";
      const randomSeed = Math.random().toString(36).substring(7);
      
      // Gerando a DNA String do sistema gamificado
      const avatarDna = `dicebear://${type}?seed=${randomSeed}`;
      
      user.profilePicture = avatarDna;
      await user.save();
      
      updatedCount++;
      if (updatedCount % 10 === 0) {
        logger.info(`${updatedCount} usuários processados...`);
      }
    }

    logger.info(`✅ Sucesso! ${updatedCount} avatares foram gerados e salvos.`);
    
    await mongodb.destroy();
    process.exit(0);
  } catch (error) {
    logger.error("Erro ao rodar seed:", error);
    process.exit(1);
  }
}

run();
