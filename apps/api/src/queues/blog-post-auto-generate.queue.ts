import { GoogleGenAI } from "@google/genai";
import { environment } from "../environment.ts";
import { BlogPostCreateUseCase } from "../modules/blog/post-admin-module/use-cases/blog-post-create.usecase.ts";
import { BlogPostGenerateAIUseCase } from "../modules/blog/post-admin-module/use-cases/blog-post-generate-ai.usecase.ts";
import type { IQueue } from "../providers/rabbitmq/rabbitmq.provider.ts";
import { QueueName } from "../queue.ts";

export class BlogPostAutoGenerateQueue implements IQueue {
  name = QueueName.BLOG_POST_AUTO_GENERATE;
  delayToNextProcessMs = 5000; // Delay entre gerações para não floodar a API
  batchSize = 1;
  retryOnFail = true;

  private generateAIUseCase: BlogPostGenerateAIUseCase;
  private createPostUseCase: BlogPostCreateUseCase;
  private genAI: GoogleGenAI;

  constructor() {
    this.generateAIUseCase = new BlogPostGenerateAIUseCase();
    this.createPostUseCase = new BlogPostCreateUseCase();
    this.genAI = new GoogleGenAI({ apiKey: environment.geminiApiKey });
  }

  async consumer(date: Date, payload: { topic: string }) {
    const { topic } = payload;
    console.log(`[Queue] Iniciando geração de post para tópico: ${topic}`);

    try {
      // 1. Gerar o conteúdo do post
      const aiResponse = await this.generateAIUseCase.execute(topic);

      // 2. Validar a qualidade com a IA
      const isValid = await this.validatePostQuality(aiResponse);

      if (!isValid) {
        console.warn(`[Queue] Post sobre "${topic}" rejeitado por qualidade.`);
        return;
      }

      // 3. Salvar o post (sem imagem de capa conforme solicitado)
      await this.createPostUseCase.execute({
        ...aiResponse,
        status: "published",
        readingTime: Math.max(
          3,
          Math.ceil(aiResponse.content.split(" ").length / 200)
        ),
      });

      console.log(`[Queue] Post criado com sucesso: ${aiResponse.title}`);
    } catch (error) {
      console.error(`[Queue] Erro ao processar tópico "${topic}":`, error);
      throw error;
    }
  }

  private async validatePostQuality(postData: any): Promise<boolean> {
    const prompt = `
      Analise o seguinte post de blog gerado por IA e decida se ele é de ALTA QUALIDADE para um blog profissional.
      Post:
      Título: ${postData.title}
      Resumo: ${postData.summary}
      Conteúdo (primeiros 300 chars): ${postData.content.substring(0, 300)}...

      Retorne APENAS um JSON: {"isGood": true/false}
    `;

    const model = (this.genAI as any).models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    const result = await model;
    try {
      let text = result.text;
      // Sanitize response: remove markdown code blocks and trim
      text = text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      const evaluation = JSON.parse(text);
      return evaluation.isGood === true;
    } catch (e) {
      return true;
    }
  }
}
