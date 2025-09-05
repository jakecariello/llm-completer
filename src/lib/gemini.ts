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
      const prompt = `I want you to act as a text adder. By that I mean I will give you a bit of text below that will contain full words in a sentence and then may end in a word cut off somewhere. That text may be anywhere from 0 to 16 characters or so. I want you to complete the phrase/sentence, and then add two more full sentences of context. When completing, you are trying to guess what I, the prompter, is trying to say. This is not constrained to an LLM context; imagine I could be saying anything in literally any kind of (not just literary) but online textual source, ranging from forums and chats to social media to reference sites to government sites to knowledge databases to libraries, etc. Make sure you are mimicking the style of the text already there and tend to give shorter responses for shorter prompts. Also make sure to inject a bit of randomness into your responses so that it's not always the same.

----------BEGIN TEXT----------
${inputText}
----------END TEXT----------

Provide only the completion text, no explanations or quotes.`;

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
