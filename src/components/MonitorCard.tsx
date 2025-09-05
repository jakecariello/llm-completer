import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { usePredictiveText } from "@/hooks/usePredictiveText";

interface MonitorCardProps {
  className?: string;
}

export function MonitorCard({ className }: MonitorCardProps) {
  const [inputText, setInputText] = useState("");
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

    // Update prediction with debounced API call
    updatePrediction(value);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Clear prediction when user presses backspace or delete
    if (e.key === "Backspace" || e.key === "Delete") {
      clearPrediction();
    }
  };

  return (
    <Card
      className={cn(
        "w-full max-w-4xl mx-auto mt-20 shadow-2xl border-0",
        "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900",
        "rounded-3xl p-8 relative overflow-hidden",
        "before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/5 before:to-transparent before:rounded-3xl",
        className
      )}
    >
      {/* Monitor bezel effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-700/20 to-slate-900/40 rounded-3xl" />

      {/* Screen glow effect */}
      <div className="absolute inset-2 bg-gradient-to-br from-slate-800/50 to-slate-900/80 rounded-2xl shadow-inner" />

      <CardContent className="relative z-10 p-0">
        {/* Monitor screen area */}
        <div className="bg-slate-900/90 rounded-2xl p-8 min-h-[400px] relative overflow-hidden">
          {/* Scan lines effect */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent opacity-50 animate-pulse" />

          {/* Content area */}
          <div className="relative z-10 h-full flex flex-col">
            {/* Title */}
            <h1 className="text-4xl font-serif text-slate-100 mb-8 text-center tracking-wide">
              LLM Completer
            </h1>

            {/* Text input area */}
            <div className="flex-1 flex flex-col">
              <div className="relative">
                <textarea
                  value={inputText}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  placeholder="Start typing..."
                  className="w-full h-32 bg-transparent text-slate-100 text-lg font-mono resize-none outline-none placeholder:text-slate-500 relative z-10"
                  style={{
                    fontFamily:
                      'ui-monospace, SFMono-Regular, "SF Mono", Consolas, "Liberation Mono", Menlo, monospace',
                  }}
                />

                {/* Predictive text overlay */}
                {predictiveText && (
                  <div className="absolute top-0 left-0 w-full h-32 pointer-events-none">
                    <div className="text-slate-400 text-lg font-mono opacity-40 leading-relaxed">
                      {inputText}
                      <span className="text-slate-300 opacity-60">
                        {predictiveText}
                      </span>
                    </div>
                  </div>
                )}

                {/* Loading indicator */}
                {isLoading && (
                  <div className="absolute top-2 right-2 text-slate-500 text-sm font-mono">
                    <div className="animate-pulse">...</div>
                  </div>
                )}

                {/* Error indicator */}
                {error && (
                  <div className="absolute top-2 right-2 text-red-400 text-sm font-mono">
                    ⚠️
                  </div>
                )}
              </div>
            </div>

            {/* Status line */}
            <div className="mt-8 pt-4 border-t border-slate-700/50">
              <div className="flex justify-between text-sm text-slate-500 font-mono">
                <span>
                  {isLoading ? "Thinking..." : error ? "Error" : "Ready"}
                </span>
                <span>{inputText.length} chars</span>
                {predictiveText && (
                  <span className="text-slate-400">
                    {predictiveText.length} chars predicted
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
