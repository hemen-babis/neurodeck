# NeuroDeck

A fast AI chat platform powered by Groq.

## Features

- **Multiple Models**: Llama 3.3, Mixtral, Gemma via Groq
- **Streaming Responses**: Real-time token streaming
- **Dark Mode**: System preference detection
- **Markdown Rendering**: Code blocks and rich text

## Available Models

- Llama 3.3 70B - High-quality, complex tasks
- Llama 3.1 8B - Fast responses
- Llama 3 70B - Reasoning tasks
- Mixtral 8x7B - Mixture-of-experts
- Gemma 2 9B - Balanced speed/quality

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env.local` with your Groq API key:
   ```
   GROQ_API_KEY=your-groq-key
   ```
   Get a key at https://console.groq.com

3. Run:
   ```bash
   npm run dev
   ```

4. Open http://localhost:3000

## Scripts

- `npm run dev` - Development server
- `npm run build` - Production build
- `npm run start` - Production server
