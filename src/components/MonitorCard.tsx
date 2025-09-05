import { useState, useEffect } from "react";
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
    <div className={cn("w-full max-w-4xl mx-auto px-8", className)}>
      <div className="space-y-8">
        <h1 className="text-6xl font-light text-center">LLM Completer</h1>

        <div className="relative">
          <textarea
            value={inputText}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="Start typing..."
            className="w-full text-5xl leading-relaxed bg-transparent border-none outline-none resize-none placeholder:text-muted-foreground"
            style={{ height: "200px" }}
          />

          {predictiveText && (
            <div className="absolute top-0 left-0 w-full pointer-events-none">
              <div
                className={`text-5xl leading-relaxed text-muted-foreground transition-opacity duration-200 ${
                  isVisible ? "opacity-40" : "opacity-0"
                }`}
                style={{ height: "200px" }}
              >
                {inputText}
                <span className="opacity-60">{predictiveText}</span>
              </div>
            </div>
          )}
        </div>

        <div className="text-center text-sm text-muted-foreground">
          {isLoading ? "Thinking..." : error ? "Error" : "Ready"}
        </div>
      </div>
    </div>
  );
}
