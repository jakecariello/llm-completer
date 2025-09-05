import { icons } from "lucide";

// Type for valid Lucide icon names
export type LucideIconName = keyof typeof icons;

// Configuration interface
export interface FaviconConfig {
  icon: LucideIconName;
  size: number;
  strokeWidth: number;
  output: string;
}

// Favicon configuration
export const FAVICON_CONFIG: FaviconConfig = {
  // Icon name from Lucide (e.g., Lightbulb, Zap, Brain, etc.)
  icon: "Zap",

  // Icon size in pixels
  size: 32,

  // Stroke width for the icon
  strokeWidth: 2,

  // Output file path relative to project root
  output: "public/favicon.svg",
} as const;

// Validation function to ensure the icon exists
export function validateIconName(iconName: string): iconName is LucideIconName {
  return iconName in icons;
}

// Get available icon names for error messages
export function getAvailableIconNames(): string[] {
  return Object.keys(icons);
}

// Get the icon data
export function getIconData(iconName: LucideIconName) {
  return icons[iconName];
}
