#!/usr/bin/env tsx

import { writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { icons } from "lucide";

const __dirname = dirname(fileURLToPath(import.meta.url));

// Type for valid Lucide icon names
type LucideIconName = keyof typeof icons;

// Configuration interface
interface FaviconConfig {
  icon: LucideIconName;
  size: number;
  strokeWidth: number;
  output: string;
}

// Favicon configuration - modify these values to customize your favicon
const FAVICON_CONFIG: FaviconConfig = {
  // Icon name from Lucide (e.g., Lightbulb, Zap, Brain, etc.)
  icon: "Sparkles",

  // Icon size in pixels
  size: 32,

  // Stroke width for the icon
  strokeWidth: 2,

  // Output file path relative to project root
  output: "public/favicon.svg",
} as const;

// Validation function to ensure the icon exists
function validateIconName(iconName: string): iconName is LucideIconName {
  return iconName in icons;
}

// Get available icon names for error messages
function getAvailableIconNames(): string[] {
  return Object.keys(icons);
}

// Get the icon data
function getIconData(iconName: LucideIconName) {
  return icons[iconName];
}

try {
  console.log(
    `🔧 Generating favicon using Lucide ${FAVICON_CONFIG.icon} icon...`
  );

  // Check if the icon exists
  if (!validateIconName(FAVICON_CONFIG.icon)) {
    console.error(`❌ Icon "${FAVICON_CONFIG.icon}" not found in Lucide`);
    console.error(
      `Available icons include: ${getAvailableIconNames()
        .slice(0, 10)
        .join(", ")}...`
    );
    process.exit(1);
  }

  // Get the icon data
  const iconData = getIconData(FAVICON_CONFIG.icon);

  if (!iconData || !Array.isArray(iconData)) {
    console.error(`❌ Invalid icon data for "${FAVICON_CONFIG.icon}"`);
    process.exit(1);
  }

  // Convert the icon data to SVG path elements
  const pathElements = iconData
    .filter(
      (item: any) => Array.isArray(item) && item[0] === "path" && item[1]?.d
    )
    .map((item: any) => `<path d="${item[1].d}" />`);

  if (pathElements.length === 0) {
    console.error(`❌ No path elements found in icon "${FAVICON_CONFIG.icon}"`);
    process.exit(1);
  }

  const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="${
    FAVICON_CONFIG.size
  }" height="${
    FAVICON_CONFIG.size
  }" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${
    FAVICON_CONFIG.strokeWidth
  }" stroke-linecap="round" stroke-linejoin="round">
${pathElements.join("\n")}
</svg>`;

  writeFileSync(join(__dirname, "..", FAVICON_CONFIG.output), svgContent);
  console.log(`✅ Favicon generated at ${FAVICON_CONFIG.output}`);
  console.log(`📊 Generated ${pathElements.length} path elements`);
} catch (error) {
  console.error(`❌ Error generating favicon:`, error);
  process.exit(1);
}
