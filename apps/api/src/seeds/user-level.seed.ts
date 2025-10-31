import { UserLevelModuleModel } from "../modules/user-level-module/user-level-module.schema.ts";

export async function userLevelSeed() {
  const levels = [
    { title: "Novato do Código", xpRequired: 0 },
    { title: "Aventureiro da Lógica", xpRequired: 100 },
    { title: "Explorador de Bugs", xpRequired: 300 },
    { title: "Domador de Variáveis", xpRequired: 700 },
    { title: "Caçador de Loops", xpRequired: 1500 },
    { title: "Mago das Funções", xpRequired: 3000 },
    { title: "Guardião do Git", xpRequired: 5000 },
    { title: "Senhor dos Frameworks", xpRequired: 8000 },
    { title: "Arquimago da Sintaxe", xpRequired: 12000 },
    { title: "Lenda da Programação", xpRequired: 20000 },
  ];

  await UserLevelModuleModel.insertMany(
    levels.map((item, index) => {
      return {
        ...item,
        level: index + 1,
      };
    })
  );
}
