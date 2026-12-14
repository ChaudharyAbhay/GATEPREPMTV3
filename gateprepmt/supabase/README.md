# Supabase Setup Guide (Storage-Optimized < 500 MB)

This app keeps **all PDFs, diagram PNGs, and question JSONs in GitHub/Vercel** (`public/` and `data/`), so Supabase uses **0 MB of file storage** and stores only tiny `profiles` and `question_progress` rows (~60 bytes per solved question).

## 1. Create a Supabase Project
1. Go to [supabase.com](https://supabase.com) and create a new project.
2. Open **SQL Editor → New Query**, paste the contents of `supabase/schema.sql`, and click **Run**.

## 2. Configure Authentication Providers
1. Go to **Authentication → Providers**:
   - **Email**: enabled by default (you can disable "Confirm email" during local testing if desired).
   - **Google**: enable Google OAuth using your Google Cloud OAuth Client ID & Secret.
2. Go to **Authentication → URL Configuration**:
   - **Site URL**: `https://your-vercel-domain.vercel.app` (or `http://localhost:3000` for local dev).
   - **Redirect URLs**: add both:
     - `http://localhost:3000/auth/callback`
     - `https://your-vercel-domain.vercel.app/auth/callback`

## 3. Add Environment Variables
Copy `.env.example` to `.env.local` inside `gateprepmt/` and fill in your values from **Project Settings → API**:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key
```

Add those exact same two variables in **Vercel Project Settings → Environment Variables**.
