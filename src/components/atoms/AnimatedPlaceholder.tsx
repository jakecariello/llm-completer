import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

interface AnimatedPlaceholderProps {
  text: string;
  className?: string;
  isVisible?: boolean;
}

export function AnimatedPlaceholder({
  text,
  className,
  isVisible = true,
}: AnimatedPlaceholderProps) {
  const [wigglingChars, setWigglingChars] = useState<Set<number>>(new Set());
  const wiggleTimeoutsRef = useRef<Map<number, NodeJS.Timeout>>(new Map());

  useEffect(() => {
    const timeouts = wiggleTimeoutsRef.current;

    if (!isVisible) {
      // Clear all timeouts when not visible
      timeouts.forEach((timeout) => clearTimeout(timeout));
      timeouts.clear();
      setWigglingChars(new Set());
      return;
    }

    const scheduleCharWiggle = (charIndex: number) => {
      const randomDelay = Math.random() * 25000;
      const timeout = setTimeout(() => {
        if (isVisible) {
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
      timeouts.set(charIndex, timeout);
    };

    // Schedule wiggle for each character
    for (let i = 0; i < text.length; i++) {
      scheduleCharWiggle(i);
    }

    return () => {
      timeouts.forEach((timeout) => clearTimeout(timeout));
      timeouts.clear();
    };
  }, [isVisible, text.length]);

  if (!isVisible) return null;

  return (
    <div
      className={cn(
        "text-5xl leading-relaxed text-muted-foreground opacity-40 pl-2 serif-text",
        className
      )}
    >
      {text.split("").map((char, index) => (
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
  );
}
