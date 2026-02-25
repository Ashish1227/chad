# Chad - AI Research Assistant for Medical Students

A modular, extensible AI research assistant built with Next.js, n8n, Supabase, and Claude API. Designed for medical and nursing students.

## Features

- **AI Chat** - Conversational assistant powered by Claude (via n8n)
- **Research Search** - Search PubMed, bioRxiv, and medRxiv databases
- **Notes** - AI-enhanced note-taking linked to research papers
- **Files** - Upload PDFs/documents, extract text, get AI summaries
- **Modular Architecture** - Add/remove capabilities via n8n brain workflows
- **Multi-User** - Supabase Auth with row-level security

## Quick Start

### 1. Clone and Install
```bash
git clone <your-repo-url>
cd chad-app
npm install
```

### 2. Set Up Supabase
1. Create project at [supabase.com](https://supabase.com)
2. Go to SQL Editor → Run `supabase/migrations/001_initial_schema.sql`
3. Copy your project URL and anon key

### 3. Set Up n8n
1. Deploy n8n on [Railway](https://railway.com/deploy/n8n) (free $5 credit)
2. Import workflow JSONs from `n8n-workflows/` folder
3. Add your Anthropic API key as a credential in n8n
4. Activate all workflows

### 4. Configure Environment
```bash
cp .env.local.example .env.local
# Edit .env.local with your Supabase and n8n URLs
```

### 5. Run Locally
```bash
npm run dev
```

### 6. Deploy to Vercel
Push to GitHub → Connect to Vercel → Add env variables → Deploy!

## Architecture

See `ARCHITECTURE.md` for the full system design, or open `chad-architecture.html` for a visual diagram.

## n8n Workflow Templates

| Workflow | File | Purpose |
|----------|------|---------|
| Orchestrator | `chad-orchestrator.json` | Routes requests to correct brain |
| Chat Brain | `chad-chat-brain.json` | Claude-powered conversations |
| Research Brain | `chad-research-brain.json` | PubMed search + AI overview |

## Adding New Modules

1. Create a new n8n workflow (the "brain")
2. Add module config to `src/lib/modules/registry.ts`
3. Create the UI page in `src/app/<module>/page.tsx`
4. Register the n8n webhook URL in `.env.local`

## License

MIT
