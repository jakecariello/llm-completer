import { useState, useEffect, useRef, ChangeEvent, KeyboardEvent } from "react";
import { usePredictiveText } from "@/hooks/usePredictiveText";
import { AnimatedPlaceholder, StatusIndicator } from "@/components/atoms";
import { Card } from "@/components/ui/card";

export function MonitorCard() {
  const [inputText, setInputText] = useState("");
  const [isPredictionVisible, setIsPredictionVisible] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const {
    predictiveText,
    leadingSpace,
    isLoading,
    error,
    updatePrediction,
    clearPrediction,
  } = usePredictiveText();

  const handleInputChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setInputText(value);

    // Immediately fade out current prediction on any keypress
    setIsPredictionVisible(false);
    clearPrediction();

    // Update prediction with debounced API call
    updatePrediction(value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // Clear prediction when user presses backspace or delete
    if (e.key === "Backspace" || e.key === "Delete") {
      setIsPredictionVisible(false);
      clearPrediction();
    }
  };

  // Focus textarea on mount
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.focus();
    }
  }, []);

  // Fade in new predictions when they arrive
  useEffect(() => {
    if (predictiveText && !isLoading) {
      // Small delay for smooth fade in
      const timer = setTimeout(() => {
        setIsPredictionVisible(true);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [predictiveText, isLoading]);

  return (
    <>
      <div className="fixed inset-0 w-full h-full px-8 py-16">
        <Card className="w-full h-full border border-border/60 rounded-3xl overflow-hidden">
          <div className="relative w-full h-full px-8 pt-16">
            <div className="relative w-full h-full">
              <textarea
                ref={textareaRef}
                value={inputText}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder=""
                className="w-full h-full text-5xl leading-relaxed bg-transparent border-none outline-none resize-none overflow-hidden serif-text whitespace-pre-wrap"
              />

              {!inputText && (
                <div className="absolute top-0 left-0 w-full pointer-events-none">
                  <AnimatedPlaceholder text="Start typing..." />
                </div>
              )}

              {predictiveText && (
                <div className="absolute top-0 left-0 w-full pointer-events-none">
                  <div
                    className={`text-5xl leading-relaxed text-muted-foreground serif-text transition-opacity duration-200 whitespace-pre-wrap ${
                      isPredictionVisible ? "opacity-40" : "opacity-0"
                    }`}
                  >
                    <span className="opacity-0 whitespace-pre-wrap">
                      {inputText}
                    </span>
                    <span className="opacity-60">
                      {leadingSpace && !inputText.endsWith(" ") && " "}
                      {predictiveText}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </Card>
      </div>

      <div className="fixed top-0 left-0 p-2 z-50">
        <StatusIndicator isLoading={isLoading} error={error} />
      </div>
    </>
  );
}
