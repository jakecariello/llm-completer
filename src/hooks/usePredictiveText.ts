import { useState, useCallback, useRef } from "react";
import { geminiService } from "@/lib/gemini";

export function usePredictiveText() {
  const [predictiveText, setPredictiveText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

  const getPrediction = useCallback(async (text: string) => {
    if (!text.trim()) {
      setPredictiveText("");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const prediction = await geminiService.getQuickPrediction(text);
      if (prediction) {
        setPredictiveText(prediction);
      } else {
        setPredictiveText("");
      }
    } catch (err) {
      console.error("Prediction error:", err);
      setError("Failed to get prediction");
      setPredictiveText("");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const debouncedGetPrediction = useCallback(
    (text: string) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        getPrediction(text);
      }, 500);
    },
    [getPrediction]
  );

  const updatePrediction = useCallback(
    (text: string) => {
      debouncedGetPrediction(text);
    },
    [debouncedGetPrediction]
  );

  const clearPrediction = useCallback(() => {
    setPredictiveText("");
    setError(null);
  }, []);

  return {
    predictiveText,
    isLoading,
    error,
    updatePrediction,
    clearPrediction,
  };
}
