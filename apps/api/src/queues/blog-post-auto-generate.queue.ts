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
      Analise se o seguinte post de blog é de ALTA QUALIDADE técnica para um blog de Engenharia de Software.
      
      Critérios:
      1. O título é técnico e relevante?
      2. O conteúdo possui códigos úteis e bem explicados?
      3. O Markdown está bem formatado (H2, H3, blocos de código)?
      4. O texto evita redundâncias (como repetir o título no corpo)?
      5. O quiz é desafiador e educativo?

      Post:
      Título: ${postData.title}
      Resumo: ${postData.summary}
      Conteúdo (primeiros 500 chars): ${postData.content.substring(0, 500)}...

      Retorne APENAS um JSON: {"isGood": true, "reason": "motivo"} ou {"isGood": false, "reason": "motivo"}
    `;

    try {
      const result = await (this.genAI as any).models.generateContent({
        model: "gemini-2.5-flash",
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: { responseMimeType: "application/json" },
      });

      let text = result.text;
      // Sanitize response: remove markdown code blocks and trim
      text = text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      const evaluation = JSON.parse(text);
      if (!evaluation.isGood) {
        console.warn(`[Queue] Post rejeitado: ${evaluation.reason}`);
      }
      return evaluation.isGood === true;
    } catch (e) {
      console.error("[Queue] Erro na validação de qualidade:", e);
      return true; // Se a IA falhar, aceitamos para não travar a fila
    }
  }
}
