import { GoogleGenAI } from "@google/genai";
import { environment } from "../../../../environment.ts";
import { PostModuleModel } from "../../post-module/post-module.schema.ts";
import { RabbitmqProvider } from "../../../../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../../../../queue.ts";

export class BlogPostAutoGenerateUseCase {
  private genAI: GoogleGenAI;

  constructor() {
    this.genAI = new GoogleGenAI({ apiKey: environment.geminiApiKey });
  }

  async execute() {
    console.log("🚀 Iniciando agendamento automático de posts...");

    // 1. Buscar títulos existentes para evitar repetição (últimos 50 para contexto)
    const existingPosts = await PostModuleModel.find({}, { title: 1 })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();
    const existingTitles = existingPosts.map((p) => p.title);

    // 2. Pedir para a IA sugerir 3 tópicos novos e interessantes
    const topics = await this.suggestTopics(existingTitles);
    console.log(`📝 Tópicos sugeridos e enviados para a fila: ${topics.join(", ")} `);

    // 3. Enviar cada tópico para a fila de processamento pesado
    for (const topic of topics) {
      RabbitmqProvider.addQueue(QueueName.BLOG_POST_AUTO_GENERATE, { topic });
    }

    return {
      message: `${topics.length} tópicos enviados para processamento na fila`,
      topics
    };
  }

  private async suggestTopics(existingTitles: string[]): Promise<string[]> {
    const prompt = `
      Você é um estrategista de conteúdo para o "Devvo Blog", um blog de elite sobre tecnologia.
  Foco: React, Next.js, Node.js, IA, Arquitetura de Software e Carreira.

      Títulos recentes:
      ${existingTitles.join("\n")}

      Sugira 3 novos títulos / tópicos específicos e práticos que seriam engajadores hoje. 
      Evite repetições de temas já abordados.

      Retorne APENAS um array JSON de strings.
  Exemplo: ["Dominando Server Actions no Next.js", "O Guia Definitivo de Micro-Frontends", "IA na Prática para Devs Backend"]
    `;

    const model = (this.genAI as any).models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    try {
      const result = await model;
      let text = result.text;

      // Sanitize response: remove markdown code blocks and trim
      text = text.replace(/```json/g, "").replace(/```/g, "").trim();

      return JSON.parse(text);
    } catch (e) {
      console.error("Erro ao sugerir tópicos:", e);
      return [
        "Tendências de Web Development para 2025",
        "Otimizando Performance com Edge Functions",
        "Segurança Avançada em APIs Node.js"
      ];
    }
  }
}
