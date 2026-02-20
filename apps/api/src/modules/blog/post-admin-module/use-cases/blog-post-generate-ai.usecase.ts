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
      Você é um Engenheiro de Software Sênior e Especialista em Arquitetura de Sistemas com anos de experiência em desenvolvimento fullstack.
      Sua tarefa é criar um artigo técnico de alta profundidade para um blog de tecnologia sobre o tópico: "${topic}".

      O público-alvo são desenvolvedores que buscam soluções práticas, código de qualidade e explicações arquiteturais.

      Requisitos do Artigo:
      1. Título: Técnico, direto e chamativo para desenvolvedores (ex: "Dominando X com Y", "Como escalar Z usando W").
      2. Resumo: Um parágrafo conciso (máximo 200 caracteres) que resume o valor técnico do artigo.
      3. Conteúdo em Markdown: 
         - NÃO repita o título no corpo do conteúdo.
         - Use uma hierarquia clara de títulos (H2, H3).
         - Introdução rápida ao problema -> Solução técnica/Arquitetural -> Exemplos de Código detalhados -> Conclusão/Melhores Práticas.
         - O conteúdo DEVE ser rico em blocos de código (mínimo 3 blocos significativos).
         - Use blocos de código formatados com a linguagem específica (ex: \`\`\`typescript, \`\`\`rust, \`\`\`go).
         - Os exemplos de código devem ser modernos, seguir clean code e incluir comentários explicativos.
      4. Categoria: Uma categoria técnica principal (ex: Backend, Frontend, DevOps, Mobile, Security).
      5. Tags: 3 a 5 tags técnicas específicas (ex: "Node.js", "Kubernetes", "React Hooks").
      6. Quiz: 3 a 5 perguntas de nível intermediário/avançado sobre os conceitos técnicos abordados no artigo.

      Estrutura do Quiz:
      - Cada pergunta deve ter 4 opções (A, B, C, D).
      - Indique o índice da resposta correta (0-3).
      - Explicação técnica detalhada do porquê a resposta está correta.

      Retorne o resultado estritamente no seguinte formato JSON:
      {
        "title": "string",
        "summary": "string",
        "content": "string (markdown)",
        "category": "string",
        "tags": ["string"],
        "quiz": [
          {
            "question": "string",
            "options": ["string", "string", "string", "string"],
            "correctAnswer": number,
            "explanation": "string"
          }
        ]
      }

      Importante:
      - Foco em CÓDIGO e ARQUITETURA.
      - Evite introduções longas ou genéricas. Vá direto ao ponto técnico.
      - Certifique-se de que o Markdown não contenha caracteres que quebrem o JSON.
      - Retorne APENAS o JSON bruto, sem blocos de código markdown em volta dele.
    `;

    try {
      const result = await (this.genAI as any).models.generateContent({
        model: "gemini-2.5-flash",
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        config: {
          responseMimeType: "application/json",
        },
      });

      let responseText = result.text;

      if (!responseText) {
        throw new Error("Nenhum texto retornado pelo Gemini");
      }

      // Sanitize response: Extract JSON more robustly
      responseText = responseText.trim();

      // Tenta encontrar o primeiro { e o último }
      const firstBrace = responseText.indexOf('{');
      const lastBrace = responseText.lastIndexOf('}');

      if (firstBrace !== -1 && lastBrace !== -1) {
        responseText = responseText.substring(firstBrace, lastBrace + 1);
      }

      try {
        return JSON.parse(responseText);
      } catch (error) {
        console.error("Erro ao fazer parse do JSON do Gemini:", responseText);
        // Tenta uma limpeza mais agressiva se falhar (remover quebras de linha dentro de strings se necessário, mas JSON.parse deveria lidar com \n se escapado)
        throw new Error("Erro ao gerar conteúdo válido da IA (JSON inválido)");
      }
    } catch (error) {
      console.error("Erro na geração do post pela IA:", error);
      throw error;
    }
  }
}
