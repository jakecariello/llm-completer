import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { usePredictiveText } from "@/hooks/usePredictiveText";

interface MonitorCardProps {
  className?: string;
}

export function MonitorCard({ className }: MonitorCardProps) {
  const [inputText, setInputText] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const {
    predictiveText,
    isLoading,
    error,
    updatePrediction,
    clearPrediction,
  } = usePredictiveText();

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setInputText(value);

    // Immediately fade out current prediction on any keypress
    setIsVisible(false);
    clearPrediction();

    // Update prediction with debounced API call
    updatePrediction(value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Clear prediction when user presses backspace or delete
    if (e.key === "Backspace" || e.key === "Delete") {
      setIsVisible(false);
      clearPrediction();
    }
  };

  // Fade in new predictions when they arrive
  useEffect(() => {
    if (predictiveText && !isLoading) {
      // Small delay for smooth fade in
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [predictiveText, isLoading]);

  return (
    <Card className={cn("w-full max-w-2xl mx-auto", className)}>
      <CardContent className="p-6">
        <h1 className="text-2xl font-semibold mb-4">LLM Completer</h1>

        <div className="space-y-4">
          <div className="relative">
            <textarea
              value={inputText}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder="Start typing..."
              className="w-full h-32 p-3 border rounded-md resize-none"
            />

            {predictiveText && (
              <div className="absolute top-3 left-3 w-full h-32 pointer-events-none">
                <div
                  className={`text-muted-foreground transition-opacity duration-200 ${
                    isVisible ? "opacity-40" : "opacity-0"
                  }`}
                >
                  {inputText}
                  <span className="opacity-60">{predictiveText}</span>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{isLoading ? "Thinking..." : error ? "Error" : "Ready"}</span>
            <span>{inputText.length} chars</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
