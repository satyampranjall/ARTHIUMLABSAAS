# ARTHIUM Labs SaaS

A dark, glassmorphism client operations SaaS for ARTHIUM Labs. The application covers dashboard analytics, client management, service catalog, multi-stage billing, payments, invoice generation/printing, and workspace settings with Supabase authentication and RLS-backed data.

## Stack

React 19 + TypeScript, Vite 8, Tailwind CSS 3.4 LTS, Framer Motion, Lucide React, Supabase Auth/Postgres/Edge Functions.

## Supabase

The app expects these environment variables:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

The schema is in `supabase/migrations/20260830_arthiumlabs_schema.sql` and includes RLS policies for tenant isolation. The `invite-user` Edge Function uses the authenticated caller's JWT and server-side Supabase service-role credentials; the service role is never shipped to the browser.

## Run locally

```bash
npm install
npm run dev
```

For a production build:

```bash
npm run build
```

The exact CloudFront background video URL is configured in `src/components/BackgroundVideo.tsx` and is autoplayed, muted, looped, and inline with a blur/dimming treatment to preserve legibility.

## Verification

`npm run typecheck` and `npm run build` are also wired into CI under `.github/workflows/verify.yml` so the same checks run when the repository is pushed to GitHub.
