# LLM Completer

A React + TypeScript + Vite application that provides intelligent text completion using Google's Gemini AI. Features real-time predictive text with proper spacing and case handling.

## Features

- Real-time text completion using Gemini AI
- Proper spacing handling with leading space detection
- Case style preservation (maintains input text case)
- Modern React with TypeScript and Vite
- Tailwind CSS for styling
- Dynamic favicon generation from Lucide React icons

## Quick Start

1. **Install dependencies:**

   ```bash
   yarn install
   ```

2. **Set up your Gemini API key:**
   Create a `.env` file in the root directory:

   ```bash
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```

   Get your API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

3. **Start development server:**
   ```bash
   yarn dev
   ```

## Available Scripts

- `yarn dev` - Start development server
- `yarn build` - Build for production
- `yarn preview` - Preview production build
- `yarn lint` - Run ESLint
- `yarn generate-favicon` - Generate favicon from Lucide icon

## Favicon Configuration

The favicon is automatically generated from any Lucide icon during installation, development, and build processes. Configure it in `src/lib/favicon.ts`:

```typescript
export const FAVICON_CONFIG = {
  // Icon name from Lucide (e.g., Lightbulb, Zap, Brain, etc.)
  icon: "Lightbulb",

  // Icon size in pixels
  size: 32,

  // Stroke width for the icon
  strokeWidth: 2,

  // Output file path relative to project root
  output: "public/favicon.svg",
} as const;
```

### Available Icons

Any icon from [Lucide](https://lucide.dev/icons) can be used. Popular options:

- `Lightbulb` - Lightbulb icon (default)
- `Zap` - Lightning bolt
- `Brain` - Brain icon
- `Code` - Code brackets
- `Sparkles` - Sparkles
- `Wand2` - Magic wand

## How It Works

1. **Text Input**: As you type, the app sends your text to Google's Gemini AI
2. **AI Prediction**: Gemini returns a JSON response with:
   - `response`: The predicted text completion
   - `leadingSpace`: Boolean indicating if a space should be added before the prediction
3. **Smart Display**: The prediction appears with proper spacing and maintains your text's case style

## Development

This project uses:

- **React 18** with TypeScript
- **Vite** for fast development and building
- **Tailwind CSS** for styling
- **Lucide** for icons
- **Google Gemini AI** for text completion

The favicon is generated dynamically using a TypeScript script (`scripts/generate-favicon.mts`) that renders Lucide icons to SVG format.
