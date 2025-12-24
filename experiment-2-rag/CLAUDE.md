# Experiment 2: RAG Agent

A Retrieval-Augmented Generation (RAG) agent with a persistent knowledge base using embeddings and vector search.

## What It Does

- Stores information you tell it in a Postgres database with vector embeddings
- Uses semantic search to find relevant information when answering questions
- Two tools: `addResource` (save info) and `getInformation` (query knowledge base)
- Only answers based on what's in its knowledge base

## Prerequisites

You need a Postgres database with the `pgvector` extension. Options:
- **Neon** (recommended, free tier): https://neon.tech
- **Supabase**: https://supabase.com
- **Local Postgres** with pgvector installed

Add your database URL to the shared `.env`:
```
DATABASE_URL=postgres://user:pass@host:5432/dbname
```

## How to Test

```bash
# 1. Push the database schema
pnpm db:push

# 2. Start the dev server
pnpm dev

# 3. Open http://localhost:3000
```

Test the knowledge base:
1. Tell it something: "My favorite programming language is TypeScript"
2. Tell it more: "I work at a company called Acme Corp"
3. Ask questions: "What is my favorite language?" or "Where do I work?"

## Key Files

- `src/app/page.tsx` - Chat UI with tool invocation display
- `src/app/api/chat/route.ts` - API route with `addResource` and `getInformation` tools
- `src/lib/ai/embedding.ts` - Embedding generation and semantic search
- `src/lib/actions/resources.ts` - Server action to create resources
- `src/lib/db/schema/` - Drizzle ORM schema for resources and embeddings
- `drizzle.config.ts` - Database configuration

## Database Commands

```bash
pnpm db:push      # Push schema changes to database
pnpm db:generate  # Generate migration files
pnpm db:migrate   # Run migrations
pnpm db:studio    # Open Drizzle Studio to view data
```

## Possible Next Steps

1. **File upload** - Parse and embed PDFs, markdown files, or web pages
2. **Chunking strategies** - Experiment with different text splitting methods
3. **Hybrid search** - Combine semantic search with keyword search
4. **Source citations** - Show which chunks were used to answer
5. **Memory management** - Add ability to forget/update information
6. **Multiple collections** - Organize knowledge into separate namespaces
7. **Different embeddings** - Try OpenAI's text-embedding-3-large or local models
