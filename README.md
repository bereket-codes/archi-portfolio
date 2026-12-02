# Archi

A portfolio platform for architecture students. Students create an account, publish projects with images, and visitors browse published work in Explore.

**Live:** https://archi-portfolio-tan.vercel.app

## Stack

React 18 + TypeScript + Vite, Tailwind CSS, React Router. Supabase for Postgres, Auth and Storage, with row-level security doing the access control.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the two values
npm run dev
```

`.env.local` needs:

```
VITE_SUPABASE_URL=https://<your-project>.supabase.co
VITE_SUPABASE_ANON_KEY=<your publishable / anon key>
```

Only the publishable key belongs in the client. Never put a `service_role` or `sb_secret_…` key here — it bypasses row-level security. If the variables are missing the app still runs, but it serves the bundled sample portfolios instead of the database.

## Database

In a fresh Supabase project, open the SQL editor and run, in order:

1. `supabase/schema.sql` — tables, row-level security policies, table grants, the `project-images` storage bucket and the trigger that creates a portfolio for every new user.
2. `supabase/seed.sql` — nine demo portfolios and their projects (safe to re-run; it only replaces rows marked `is_demo`).

Then in **Authentication → URL Configuration** set **Site URL** to your deployed origin and add `http://localhost:3000/**` plus the deployed domain to the redirect allow-list, so password-reset links return to the right place. Email confirmation is optional: with no custom SMTP configured, leave it off.

## Deploy

Vercel, framework preset **Vite**, build `npm run build`, output `dist`. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under Settings → Environment Variables for Production, then redeploy — Vite inlines them at build time, so adding them without a redeploy changes nothing.

## Layout

- `src/pages` — routes; `dashboard/` holds the signed-in studio, `auth/` the sign-in flows.
- `src/lib/store.tsx` — Supabase session, queries and row↔type mapping.
- `src/lib/images.ts` — client-side resize and Storage upload.
- `supabase/` — schema and seed SQL.
