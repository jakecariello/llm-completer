import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { usePredictiveText } from "@/hooks/usePredictiveText";
import { AnimatedPlaceholder } from "@/components/AnimatedPlaceholder";
import { StatusIndicator } from "@/components/StatusIndicator";

interface MonitorCardProps {
  className?: string;
}

export function MonitorCard({ className }: MonitorCardProps) {
  const [inputText, setInputText] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const {
    predictiveText,
    leadingSpace,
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
        setIsVisible(true);
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [predictiveText, isLoading]);

  return (
    <>
      <div className={cn("w-full max-w-4xl mx-auto px-8 pt-32", className)}>
        <div className="space-y-8">
          <div className="relative">
            <textarea
              ref={textareaRef}
              value={inputText}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              placeholder=""
              className="w-full text-5xl leading-relaxed bg-transparent border-none outline-none resize-none overflow-hidden"
              style={{ height: "200px" }}
            />

            {!inputText && (
              <div className="absolute top-0 left-0 w-full pointer-events-none">
                <AnimatedPlaceholder text="Start typing..." />
              </div>
            )}

            {predictiveText && (
              <div className="absolute top-0 left-0 w-full pointer-events-none">
                <div
                  className={`text-5xl leading-relaxed text-muted-foreground transition-opacity duration-200 ${
                    isVisible ? "opacity-40" : "opacity-0"
                  }`}
                  style={{ height: "200px" }}
                >
                  <span className="opacity-0">{inputText}</span>
                  <span className="opacity-60">
                    {leadingSpace && !inputText.endsWith(" ") && " "}
                    {predictiveText}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="fixed top-0 left-0 p-2 z-50">
        <StatusIndicator isLoading={isLoading} error={error} />
      </div>
    </>
  );
}
