import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || "");

export interface PredictionResult {
  text: string;
  confidence?: number;
}

export class GeminiService {
  private model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  private isGenerating = false;

  async getPrediction(inputText: string): Promise<PredictionResult | null> {
    if (!import.meta.env.VITE_GEMINI_API_KEY) {
      console.warn(
        "VITE_GEMINI_API_KEY not found. Please set your Gemini API key."
      );
      return null;
    }

    if (this.isGenerating) {
      return null;
    }

    if (!inputText.trim()) {
      return null;
    }

    this.isGenerating = true;

    try {
      const prompt = `You are an AI writing assistant. Given the following text, provide a helpful continuation or completion that would naturally follow. Keep it concise (1-3 sentences max) and maintain the same tone and style.

Text: "${inputText}"

Provide only the continuation text, no explanations or quotes.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text().trim();

      this.isGenerating = false;

      return {
        text: text,
        confidence: 0.8, // Placeholder confidence score
      };
    } catch (error) {
      console.error("Error calling Gemini API:", error);
      this.isGenerating = false;
      return null;
    }
  }

  async getQuickPrediction(inputText: string): Promise<string | null> {
    const result = await this.getPrediction(inputText);
    return result?.text || null;
  }
}

export const geminiService = new GeminiService();
