# Xandrea Harshey Services Inc. Website

Next.js App Router website with a floating AI assistant for Xandrea Harshey Services Inc.

## AI Assistant

The assistant uses NVIDIA's OpenAI-compatible DeepSeek Flash endpoint on the server only.

- Company knowledge lives in `data/xandrea-knowledge.txt`.
- The chat API route is `app/api/chat/route.ts`.
- The floating chat widget is `components/XandreaChatBot.tsx`.
- The API key belongs in `.env.local` as `NVIDIA_API_KEY`.

Use `.env.local.example` as the format reference:

```bash
NVIDIA_API_KEY=your_nvidia_api_key_here
```

## Local Development

Install dependencies:

```bash
npm install
```

Run the site locally:

```bash
npm run dev
```

Open `http://localhost:3000`.

Build for production:

```bash
npm run build
```
