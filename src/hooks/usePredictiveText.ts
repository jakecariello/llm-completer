import { useState, useCallback, useRef } from "react";
import { geminiService } from "@/lib/gemini";

export function usePredictiveText() {
  const [predictiveText, setPredictiveText] = useState("");
  const [leadingSpace, setLeadingSpace] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);

  const getPrediction = useCallback(async (text: string) => {
    if (!text.trim()) {
      setPredictiveText("");
      setLeadingSpace(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const prediction = await geminiService.getPrediction(text);
      if (prediction) {
        setPredictiveText(prediction.response);
        setLeadingSpace(prediction.leadingSpace);
      } else {
        setPredictiveText("");
        setLeadingSpace(false);
      }
    } catch (err) {
      console.error("Prediction error:", err);
      setError("Failed to get prediction");
      setPredictiveText("");
      setLeadingSpace(false);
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
      }, 2000);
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
    setLeadingSpace(false);
    setError(null);
  }, []);

  return {
    predictiveText,
    leadingSpace,
    isLoading,
    error,
    updatePrediction,
    clearPrediction,
  };
}
