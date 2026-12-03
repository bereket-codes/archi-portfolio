-- Archi — Supabase schema
-- Paste this whole file into Supabase → SQL Editor → New query → Run.
-- Safe to re-run: it drops and recreates the Archi objects only.

-- ---------------------------------------------------------------- reset
drop table if exists projects cascade;
drop table if exists portfolios cascade;
drop table if exists profiles cascade;
drop function if exists handle_new_user() cascade;
drop function if exists set_updated_at() cascade;

-- ---------------------------------------------------------------- tables
create table profiles (
  id         uuid primary key references auth.users(id) on delete cascade,
  email      text not null,
  name       text not null,
  created_at timestamptz not null default now()
);

create table portfolios (
  id              uuid primary key default gen_random_uuid(),
  owner_id        uuid references auth.users(id) on delete cascade,
  slug            text not null unique,
  name            text not null default '',
  title           text not null default '',
  university      text not null default '',
  level           text not null default '1st Year',
  graduation_year int  not null default extract(year from now())::int,
  location        text not null default '',
  about           text not null default '',
  cover           text not null default '',
  specializations text[] not null default '{}',
  software        text[] not null default '{}',
  skills          text[] not null default '{}',
  education       jsonb  not null default '[]',
  experience      jsonb  not null default '[]',
  contact         jsonb  not null default '{}',
  featured        boolean not null default false,
  visibility      text not null default 'draft'
                  check (visibility in ('public', 'unlisted', 'draft')),
  theme           text not null default 'studio'
                  check (theme in ('studio', 'blueprint', 'terracotta', 'forest', 'graphite', 'mono')),
  -- Portfolio Studio: the published design and a private draft of the next one.
  config          jsonb not null default '{}'::jsonb,
  draft_config    jsonb,
  previous_config jsonb,
  is_demo         boolean not null default false,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create table projects (
  id           uuid primary key default gen_random_uuid(),
  portfolio_id uuid not null references portfolios(id) on delete cascade,
  title        text not null,
  category     text not null,
  year         int  not null,
  location     text,
  summary      text not null default '',
  description  text not null default '',
  concept      text,
  objectives   jsonb  not null default '[]',
  tools        text[] not null default '{}',
  role         text not null default '',
  cover        text not null default '',
  images       jsonb  not null default '[]',
  status       text not null default 'draft'
               check (status in ('published', 'draft')),
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index projects_portfolio_idx on projects (portfolio_id, created_at desc);
create index portfolios_visibility_idx on portfolios (visibility, featured);

-- ---------------------------------------------------------------- grants
-- Supabase no longer grants table access to the browser roles by default, so
-- without this every query from the app fails with "permission denied for
-- table portfolios". Row level security (below) still decides which rows each
-- role can see; these grants only allow the requests to reach that check.
grant usage on schema public to anon, authenticated;

grant select on portfolios, projects to anon;
grant select, insert, update on portfolios  to authenticated;
grant select, insert, update on profiles    to authenticated;
grant select, insert, update, delete on projects to authenticated;

-- ---------------------------------------------------------------- updated_at
create function set_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

create trigger portfolios_updated_at before update on portfolios
  for each row execute function set_updated_at();
create trigger projects_updated_at before update on projects
  for each row execute function set_updated_at();

-- ---------------------------------------------------------------- new sign-up
-- Creates the profile row and an empty portfolio with a unique slug.
create function handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare
  display_name text;
  base text;
  candidate text;
  n int := 1;
begin
  display_name := coalesce(
    nullif(new.raw_user_meta_data->>'name', ''),
    split_part(new.email, '@', 1)
  );

  insert into profiles (id, email, name) values (new.id, new.email, display_name);

  base := trim(both '-' from regexp_replace(lower(display_name), '[^a-z0-9]+', '-', 'g'));
  if base = '' then base := 'portfolio'; end if;

  candidate := base;
  while exists (select 1 from portfolios where slug = candidate) loop
    n := n + 1;
    candidate := base || '-' || n;
  end loop;

  insert into portfolios (owner_id, slug, name)
  values (new.id, candidate, display_name);

  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function handle_new_user();

-- ---------------------------------------------------------------- RLS
alter table profiles   enable row level security;
alter table portfolios enable row level security;
alter table projects   enable row level security;

-- profiles: only the owner can read or change their row
create policy "read own profile"   on profiles for select using (auth.uid() = id);
create policy "update own profile" on profiles for update using (auth.uid() = id);
create policy "insert own profile" on profiles for insert with check (auth.uid() = id);

-- portfolios: anyone may read non-draft portfolios; owners own every row they touch
create policy "read visible portfolios" on portfolios for select
  using (visibility <> 'draft' or owner_id = auth.uid());
create policy "insert own portfolio" on portfolios for insert
  with check (owner_id = auth.uid());
create policy "update own portfolio" on portfolios for update
  using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy "delete own portfolio" on portfolios for delete
  using (owner_id = auth.uid());

-- projects: published projects on a visible portfolio are public; owners see all of theirs
create policy "read visible projects" on projects for select
  using (
    (status = 'published' and exists (
      select 1 from portfolios p
      where p.id = projects.portfolio_id and p.visibility <> 'draft'
    ))
    or exists (
      select 1 from portfolios p
      where p.id = projects.portfolio_id and p.owner_id = auth.uid()
    )
  );
create policy "write own projects" on projects for insert
  with check (exists (
    select 1 from portfolios p
    where p.id = projects.portfolio_id and p.owner_id = auth.uid()
  ));
create policy "update own projects" on projects for update
  using (exists (
    select 1 from portfolios p
    where p.id = projects.portfolio_id and p.owner_id = auth.uid()
  ));
create policy "delete own projects" on projects for delete
  using (exists (
    select 1 from portfolios p
    where p.id = projects.portfolio_id and p.owner_id = auth.uid()
  ));

-- ---------------------------------------------------------------- grants
-- Newer Supabase projects no longer hand table privileges to the API roles
-- automatically. Without these, the anon/authenticated roles get
-- "permission denied for table ..." before row level security is even
-- consulted. Grants only open the table; the policies above decide the rows.
grant usage on schema public to anon, authenticated;

grant select on public.portfolios to anon, authenticated;
grant insert, update, delete on public.portfolios to authenticated;

grant select on public.projects to anon, authenticated;
grant insert, update, delete on public.projects to authenticated;

grant select, update on public.profiles to authenticated;

-- ---------------------------------------------------------------- storage
-- Public bucket for project images. Files must live under <user-id>/...
insert into storage.buckets (id, name, public)
values ('project-images', 'project-images', true)
on conflict (id) do nothing;

create policy "public read project images" on storage.objects for select
  using (bucket_id = 'project-images');
create policy "upload own project images" on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'project-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
create policy "update own project images" on storage.objects for update
  to authenticated
  using (
    bucket_id = 'project-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );
create policy "delete own project images" on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'project-images'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- ---------------------------------------------------------------- demo data
-- The 9 example portfolios stay visible with is_demo = true and no owner.
-- They are inserted from the app's seed file by a separate script, not here,
-- so this file stays re-runnable without deleting real students' work.
