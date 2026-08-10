# Walimatulurus Hakim & Farhana

Mobile-first Next.js wedding invitation with animated opening, a guided RSVP page, and protected Supabase admin dashboard.

## Run locally

```bash
cp .env.example .env.local
npm install
npm run dev
```

## Enable Supabase RSVP

1. Create or open a Supabase project and copy its Project URL, anon/publishable key, and service-role key into `.env.local`.
2. In Supabase SQL Editor, run [`db/schema.sql`](db/schema.sql). It enables the protected RSVP table and Realtime updates for the dashboard.
3. In Supabase Authentication, create the organiser's email/password user, then add that exact email to `public.admin_users` as documented in the SQL file.

Never place `SUPABASE_SERVICE_ROLE_KEY` in client code or any `NEXT_PUBLIC_` variable.

Read [`docs/HANDOFF.yaml`](docs/HANDOFF.yaml) first for current setup and release state.
