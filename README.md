# Postly

AI-powered social media content planner. Generate 30 days of Instagram and TikTok captions tailored to your niche and tone of voice.

## Stack

- **Next.js 15** (App Router)
- **Tailwind CSS 4**
- **Supabase** (auth + PostgreSQL)
- **Anthropic Claude** (caption generation)

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Run the SQL in `supabase/migrations/001_schema.sql` in the Supabase SQL Editor (this drops and recreates all Postly tables)
3. Copy `.env.local.example` to `.env.local` and fill in your keys:

```bash
cp .env.local.example .env.local
```

### 3. Add your Anthropic API key

Set `ANTHROPIC_API_KEY` in `.env.local`. Caption generation uses Claude Haiku (`claude-haiku-4-5-20251001`).

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Usage

1. **Sign up** with email and password
2. **Onboarding** — enter your niche (e.g. "personal trainer") and tone (e.g. "fun and motivating")
3. **Dashboard** — browse your 30-day content calendar, filter by platform, copy captions

## Project structure

```
src/
├── app/              # Pages and API routes
├── components/       # UI components
└── lib/              # Supabase clients, AI helper, types
supabase/migrations/  # Database schema
```
