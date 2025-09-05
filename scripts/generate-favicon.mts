#!/usr/bin/env tsx

import { writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));

try {
  // Import the TypeScript config directly
  const { FAVICON_CONFIG } = await import("../src/lib/favicon.ts");

  console.log(
    `🔧 Generating favicon using Lucide ${FAVICON_CONFIG.icon} icon...`
  );

  // Import lucide icons
  const { icons } = await import("lucide");

  // Check if the icon exists
  if (!(FAVICON_CONFIG.icon in icons)) {
    console.error(`❌ Icon "${FAVICON_CONFIG.icon}" not found in Lucide`);
    console.error(
      `Available icons include: ${Object.keys(icons)
        .slice(0, 10)
        .join(", ")}...`
    );
    process.exit(1);
  }

  // Get the icon data
  const iconData = icons[FAVICON_CONFIG.icon as keyof typeof icons];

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
