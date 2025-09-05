import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { usePredictiveText } from "@/hooks/usePredictiveText";
import { Loader2, AlertCircle, Circle } from "lucide-react";

interface MonitorCardProps {
  className?: string;
}

export function MonitorCard({ className }: MonitorCardProps) {
  const [inputText, setInputText] = useState("");
  const [isVisible, setIsVisible] = useState(false);
  const [wigglingChars, setWigglingChars] = useState<Set<number>>(new Set());
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const wiggleTimeoutsRef = useRef<Map<number, NodeJS.Timeout>>(new Map());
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

  // Wiggle animation for individual characters
  useEffect(() => {
    if (inputText) {
      // Clear all timeouts when user starts typing
      wiggleTimeoutsRef.current.forEach((timeout) => clearTimeout(timeout));
      wiggleTimeoutsRef.current.clear();
      setWigglingChars(new Set());
      return;
    }

    const placeholderText = "Start typing...";
    const scheduleCharWiggle = (charIndex: number) => {
      const randomDelay = Math.random() * 25000;
      const timeout = setTimeout(() => {
        if (!inputText) {
          setWigglingChars((prev) => new Set(prev).add(charIndex));
          setTimeout(() => {
            setWigglingChars((prev) => {
              const newSet = new Set(prev);
              newSet.delete(charIndex);
              return newSet;
            });
          }, 1200); // Wiggle duration
          scheduleCharWiggle(charIndex); // Schedule next wiggle for this char
        }
      }, randomDelay);
      wiggleTimeoutsRef.current.set(charIndex, timeout);
    };

    // Schedule wiggle for each character
    for (let i = 0; i < placeholderText.length; i++) {
      scheduleCharWiggle(i);
    }

    return () => {
      const timeouts = wiggleTimeoutsRef.current;
      timeouts.forEach((timeout) => clearTimeout(timeout));
      timeouts.clear();
    };
  }, [inputText]);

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
                <div className="text-5xl leading-relaxed text-muted-foreground opacity-40 pl-2">
                  {"Start typing...".split("").map((char, index) => (
                    <span
                      key={index}
                      className={cn(
                        "inline-block origin-center",
                        wigglingChars.has(index) && "animate-wiggle"
                      )}
                    >
                      {char === " " ? "\u00A0" : char}
                    </span>
                  ))}
                </div>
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
                    {leadingSpace ? " " : ""}
                    {predictiveText}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="fixed top-0 left-0 p-2 z-50">
        <div className="w-4 h-4 relative flex items-center justify-center">
          <div
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ease-in-out ${
              isLoading ? "opacity-100" : "opacity-0"
            }`}
          >
            <Loader2 className="w-4 h-4 text-green-500/60 animate-spin" />
          </div>
          <div
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ease-in-out ${
              error ? "opacity-100" : "opacity-0"
            }`}
          >
            <AlertCircle className="w-4 h-4 text-red-500/60" />
          </div>
          <div
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ease-in-out ${
              !isLoading && !error ? "opacity-100" : "opacity-0"
            }`}
          >
            <Circle className="w-4 h-4 text-green-500/60 fill-current" />
          </div>
        </div>
      </div>
    </>
  );
}
