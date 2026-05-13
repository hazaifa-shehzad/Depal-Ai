import "server-only";

import { GoogleGenerativeAI, HarmBlockThreshold, HarmCategory } from "@google/generative-ai";
import { APP_CONFIG } from "@/lib/constants/app-config";
import { parseAIJson } from "./ai-response-parser";

let cachedClient: GoogleGenerativeAI | null = null;

function getGeminiClient(): GoogleGenerativeAI {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("Missing GEMINI_API_KEY environment variable.");
  }

  if (!cachedClient) {
    cachedClient = new GoogleGenerativeAI(apiKey);
  }

  return cachedClient;
}

export function getGeminiModel(modelName = APP_CONFIG.aiModel) {
  return getGeminiClient().getGenerativeModel({
    model: modelName,
    generationConfig: {
      temperature: 0.35,
      topP: 0.9,
      topK: 40,
      maxOutputTokens: 4096,
    },
    safetySettings: [
      {
        category: HarmCategory.HARM_CATEGORY_HARASSMENT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
      {
        category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
        threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
      },
    ],
  });
}

export async function generateGeminiText(prompt: string, modelName?: string): Promise<string> {
  const model = getGeminiModel(modelName);
  const result = await model.generateContent(prompt);
  return result.response.text();
}

export async function generateGeminiJson<T>(prompt: string, modelName?: string): Promise<T> {
  const text = await generateGeminiText(prompt, modelName);
  return parseAIJson<T>(text).data;
}
