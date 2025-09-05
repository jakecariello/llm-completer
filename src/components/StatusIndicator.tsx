import { Loader2, AlertCircle, Circle } from "lucide-react";

interface StatusIndicatorProps {
  isLoading: boolean;
  error: string | null;
  className?: string;
}

export function StatusIndicator({
  isLoading,
  error,
  className,
}: StatusIndicatorProps) {
  return (
    <div
      className={`w-4 h-4 relative flex items-center justify-center ${
        className || ""
      }`}
    >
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
  );
}
