# AI Experiments

A collection of AI SDK experiments with shared configuration.

## Structure

```
ai-experiments/
├── .env                    # Shared API keys (all experiments use this)
├── experiment-1-chatbot/   # Simple streaming chatbot
└── experiment-2-rag/       # RAG agent with knowledge base
```

## Shared Environment

All experiments symlink to the root `.env` file. Edit it once, and all experiments pick up the changes.

**Current keys configured:**
- `OPENAI_API_KEY` - Required for both experiments
- `GEMINI_API_KEY` - Available for future experiments
- `DATABASE_URL` - Required for RAG experiment

## Quick Start

```bash
# Experiment 1: Chatbot
cd experiment-1-chatbot && pnpm dev

# Experiment 2: RAG (requires database setup first)
cd experiment-2-rag && pnpm db:push && pnpm dev
```

## Adding New Experiments

1. Create a new folder: `experiment-N-name/`
2. Symlink the env: `ln -s ../.env .env.local`
3. Add a CLAUDE.md explaining the experiment

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **AI SDK**: Vercel AI SDK v6
- **Styling**: Tailwind CSS v4
- **Database**: Drizzle ORM + Postgres (for RAG)
