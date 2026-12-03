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

## Portfolio Studio

Every student arranges their public page in `/studio` (Dashboard → Portfolio Studio). Five layouts — Obsidian, Atelier, Monolith, Canvas and Nocturne — are separate renderers behind `PortfolioRenderer`; they share one configuration document, so a layout never contains a hard-coded palette.

The configuration lives in two `jsonb` columns on `portfolios`:

- `config` — the published design, rendered for visitors.
- `draft_config` — private work in progress. “Save draft” writes here; “Publish” copies it to `config` and clears the draft.
- `previous_config` — the design that was live before the last publish, so “Restore previous” can undo one publish.

Colours are stored as hex values inside the configuration and applied as CSS variables (`--pf-*` in `src/index.css`), so customisation adds no storage objects and no image bandwidth. Palette and accent choices are curated per theme, which keeps contrast readable. Existing projects migrate automatically: rows without a configuration fall back to the legacy `theme` word.

If you already deployed before the Studio existed, add the columns once:

```sql
alter table portfolios
  add column if not exists config jsonb not null default '{}'::jsonb,
  add column if not exists draft_config jsonb,
  add column if not exists previous_config jsonb;
```

## Deploy

Vercel, framework preset **Vite**, build `npm run build`, output `dist`. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` under Settings → Environment Variables for Production, then redeploy — Vite inlines them at build time, so adding them without a redeploy changes nothing.

## Layout

- `src/pages` — routes; `dashboard/` holds the signed-in studio, `auth/` the sign-in flows.
- `src/portfolio` — the five public layouts, the shared renderer and the Studio configuration model.
- `src/lib/store.tsx` — Supabase session, queries and row↔type mapping.
- `src/lib/images.ts` — client-side resize and Storage upload.
- `supabase/` — schema and seed SQL.
