# Experiment 1: AI Chatbot

A simple streaming chatbot built with the Vercel AI SDK and OpenAI.

## What It Does

- Real-time streaming chat interface using `useChat` hook
- Connects to OpenAI's GPT-4o model
- Messages stream in as they're generated
- Clean, responsive UI with Tailwind CSS

## How to Test

```bash
# Start the dev server
pnpm dev

# Open http://localhost:3000
```

Try asking:
- "What is the capital of France?"
- "Explain quantum computing in simple terms"
- "Write a haiku about programming"

## Key Files

- `src/app/page.tsx` - Chat UI using `useChat` hook
- `src/app/api/chat/route.ts` - API route that calls OpenAI

## Possible Next Steps

1. **Add different models** - Install `@ai-sdk/anthropic` or `@ai-sdk/google` to try Claude or Gemini
2. **System prompts** - Customize the assistant's personality in the route handler
3. **Message history** - Persist conversations to localStorage or a database
4. **Multi-modal** - Add image upload support (GPT-4o supports vision)
5. **Tool calling** - Give the AI tools to perform actions (see experiment-2-rag)
6. **Streaming UI** - Show typing indicators, token counts, or response time
