import { GoogleGenerativeAI } from "@google/generative-ai";
import { GEMINI_PREDICTION_PROMPT } from "@/prompts";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY || "");

export interface PredictionResult {
  response: string;
  leadingSpace: boolean;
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
      const prompt = GEMINI_PREDICTION_PROMPT.replace("{inputText}", inputText);

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text().trim();

      this.isGenerating = false;

      // Debug: log the raw response
      console.log("Raw Gemini response:", text);

      try {
        // Try to extract JSON from the response in case there's extra text
        let jsonText = text;

        // Remove markdown code blocks if present
        jsonText = jsonText.replace(/```json\s*/g, "").replace(/```\s*/g, "");

        // Look for JSON object boundaries
        const jsonStart = jsonText.indexOf("{");
        const jsonEnd = jsonText.lastIndexOf("}");

        if (jsonStart !== -1 && jsonEnd !== -1 && jsonEnd > jsonStart) {
          jsonText = jsonText.substring(jsonStart, jsonEnd + 1);
          console.log("Extracted JSON:", jsonText);
        }

        // Clean up the JSON text before parsing
        jsonText = jsonText.trim();

        // Parse the JSON response
        const parsed = JSON.parse(jsonText);

        // Validate that we have the required fields
        if (
          typeof parsed.response !== "string" ||
          typeof parsed.leadingSpace !== "boolean"
        ) {
          throw new Error("Invalid response format");
        }

        console.log("Successfully parsed JSON:", parsed);
        console.log("Response body JSON:", JSON.stringify(parsed, null, 2));

        return {
          response: parsed.response,
          leadingSpace: parsed.leadingSpace,
          confidence: 0.8, // Placeholder confidence score
        };
      } catch (parseError) {
        console.error("Error parsing Gemini response:", parseError);
        console.error("Raw response:", text);

        // Fallback: try to extract text if JSON parsing fails
        return {
          response: text,
          leadingSpace: false, // Default to false if we can't parse
          confidence: 0.5, // Lower confidence for fallback
        };
      }
    } catch (error) {
      console.error("Error calling Gemini API:", error);
      this.isGenerating = false;
      return null;
    }
  }

  async getQuickPrediction(inputText: string): Promise<string | null> {
    const result = await this.getPrediction(inputText);
    return result?.response || null;
  }
}

export const geminiService = new GeminiService();
