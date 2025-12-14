import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";
import { environment } from "../environment";
import { LessonModuleModel } from "../modules/lesson-module/lesson-module.schema";

export async function seedAudio() {
  console.log("Fetching a lesson...");
  const lesson = await LessonModuleModel.findOne();

  if (!lesson) {
    console.error("No lessons found.");
    process.exit(1);
  }

  console.log(`Using lesson: ${lesson.title}`);

  const textToSpeak = `
    Lição: ${lesson.title}.
    ${lesson.content.map((b) => b.content).join(" ")}
  `.slice(0, 500);

  console.log("Text to speak:", textToSpeak);

  const googleAI = new GoogleGenAI({ apiKey: environment.geminiApiKey });

  console.log("Generating audio with Gemini...");

  try {
    const response = await googleAI.models.generateContent({
      model: "gemini-2.0-flash-exp",
      contents: [
        {
          role: "user",
          parts: [
            { text: "Generate an audio of this text in Portuguese:" },
            { text: textToSpeak },
          ],
        },
      ],
      config: {
        responseModalities: ["AUDIO"],
      },
    });

    console.log("Response received.");

    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
      const part = candidates[0].content.parts[0];
      if (part.inlineData && part.inlineData.data) {
        console.log("Found inline data.");
        const buffer = Buffer.from(part.inlineData.data, "base64");
        const outputPath = path.resolve("audio_output.wav");
        fs.writeFileSync(outputPath, buffer);
        console.log(`Audio saved to ${outputPath}`);
      } else {
        console.log(
          "No inline data found. Response parts:",
          JSON.stringify(candidates[0].content.parts, null, 2)
        );
      }
    }
  } catch (error) {
    console.error("Error generating audio:", error);
  }
}

seedAudio();
