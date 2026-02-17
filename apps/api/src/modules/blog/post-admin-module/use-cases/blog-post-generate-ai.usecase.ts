import { GoogleGenAI } from "@google/genai";
import { environment } from "../../../../environment.ts";

export class BlogPostGenerateAIUseCase {
  private genAI: GoogleGenAI;

  constructor() {
    this.genAI = new GoogleGenAI({ apiKey: environment.geminiApiKey });
  }

  async execute(topic: string) {
    if (!topic) {
      throw new Error("Tópico é obrigatório");
    }

    const prompt = `
      Você é um redator especialista em tecnologia e desenvolvimento web. 
      Crie um artigo de blog completo e engajador sobre o tópico: "${topic}".

      O artigo deve conter:
      1. Um título chamativo.
      2. Um resumo breve (máximo 200 caracteres).
      3. O conteúdo em formato Markdown, bem estruturado com títulos (H2, H3), listas e blocos de código se apropriado.
      4. Uma categoria sugerida.
      5. Uma lista de tags relevantes (máximo 5 tags).

      Retorne o resultado estritamente em formato JSON com a seguinte estrutura:
      {
        "title": "...",
        "summary": "...",
        "content": "...",
        "category": "...",
        "tags": ["tag1", "tag2", ...]
      }

      Importante: Retorne APENAS o JSON, sem nenhum outro texto antes ou depois.
    `;

    const model = (this.genAI as any).models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const result = await model;
    const responseText = result.text;

    if (!responseText) {
      throw new Error("Nenhum texto retornado pelo Gemini");
    }

    try {
      return JSON.parse(responseText);
    } catch (error) {
      console.error("Erro ao fazer parse do JSON do Gemini:", responseText);
      throw new Error("Erro ao gerar conteúdo válido da IA");
    }
  }
}
