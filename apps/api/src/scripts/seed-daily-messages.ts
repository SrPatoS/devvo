import { DailyMessageModuleModel } from "../modules/daily-message-module/daily-message-module.schema.ts";
import { MongodbProvider } from "../providers/mongodb/mongodb.provider.ts";

async function run() {
  console.log("Connecting to DB...");
  const mongo = new MongodbProvider();
  await mongo.awake();

  try {
    const prompt = `Você é um assistente criativo no estilo Duolingo, um pouco passivo-agressivo mas muito motivador. Gere 5 notificações diárias para desenvolvedores não desistirem de programar e abrirem o app DEVVO. 
IMPORTANTE: NÃO escreva nenhuma explicação. APENAS retorne um array JSON válido onde cada objeto tem "title" e "text". 
ATENÇÃO: NÃO mencione quantidades de horas ou dias específicos (ex: não diga "Faz 2h", "Faz 5 dias"). Foque apenas no engajamento generalista (ex: "Sentiu minha falta?", "Seu código está te esperando!").
Exemplo estrito:
[
  {"title": "Vamos codar?", "text": "O seu código está te chamando! Vem pro Devvo aprender mais um pouquinho."}
]`;

    console.log("Gerando notificações com Ollama local (qwen2.5-coder)...");
    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "qwen2.5-coder",
        prompt: prompt,
        stream: false,
        system: "You are a JSON API. You must rely purely on the prompt and only return valid JSON. Do not return markdown, do not return explanations. You must only return JSON arrays.",
        format: "json",
      }),
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch from Ollama: ${response.statusText}`);
    }

    const result = await response.json() as any;
    let sampleMessages: { title: string, text: string }[] = [];

    try {
      let cleanJson = result.response.replace(/```json/g, '').replace(/```/g, '').trim();
      const startIdx = cleanJson.indexOf('[');
      const endIdx = cleanJson.lastIndexOf(']');
      if (startIdx !== -1 && endIdx !== -1) {
        cleanJson = cleanJson.substring(startIdx, endIdx + 1);
      }
      sampleMessages = JSON.parse(cleanJson);
    } catch (err) {
      console.error("Falha ao parsear o JSON retornado pelo Ollama. Resposta bruta:", result.response);
      console.log("Injetando fallback...");
      sampleMessages = [
        { title: "Sentiu minha falta? 🥺", text: "Faz um tempinho que você não pratica. Vamos de DEVVO agora!" },
        { title: "Seu código está chorando! 😭", text: "Escrever meia linha já conta. Não deixe o ritmo morrer!" },
        { title: "Sua IDE te abandonou? 💔", text: "Volta pra ela! Vem resolver um desafio rapidinho." },
        { title: "Bora codar! 💻", text: "O teclado está te chamando para mais uma sessão de estudos." }
      ];
    }

    if (!Array.isArray(sampleMessages) || !sampleMessages[0]?.title) {
      throw new Error("Ollama não retornou um array de objetos com title e text válido.");
    }

    const payload = sampleMessages.map((item: any) => ({
      title: item.title,
      text: item.text
    }));

    await DailyMessageModuleModel.deleteMany({});
    await DailyMessageModuleModel.insertMany(payload);

    console.log(`✅ Foram inseridas ${payload.length} mensagens diárias geradas pelo Ollama!`);
  } catch (e) {
    console.error("❌ Erro ao rodar seed de daily messages:", e);
  } finally {
    await mongo.destroy();
    process.exit(0);
  }
}

run();
