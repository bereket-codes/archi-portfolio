-- Archi — fix database access for an existing project
-- Run this ONCE in Supabase → SQL Editor → New query → Run.
--
-- Why: Supabase no longer grants table access to the anon / authenticated roles
-- automatically in new projects. Without these grants every request from the app
-- fails with: permission denied for table portfolios
--
-- Do NOT re-run supabase/schema.sql to fix this: it drops and recreates the
-- tables, which would delete your account's portfolio row. This file only adds
-- permissions and never touches your data.
--
-- Row level security still decides which rows each role can see. These grants
-- only let a request reach that check.

grant usage on schema public to anon, authenticated;

grant select on portfolios, projects to anon;
grant select, insert, update on portfolios  to authenticated;
grant select, insert, update on profiles    to authenticated;
grant select, insert, update, delete on projects to authenticated;

-- ---------------------------------------------------------------- verify
-- Expect 9 (or more) portfolios and 22 projects once supabase/seed.sql has run.
select (select count(*) from portfolios) as portfolios,
       (select count(*) from projects)   as projects,
       (select count(*) from portfolios where is_demo) as demo_portfolios;
