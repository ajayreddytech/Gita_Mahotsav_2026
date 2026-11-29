-- ============================================================================
-- 0011: table privileges for signed-in volunteers.
-- Row Level Security decides which ROWS a user can touch. These GRANTs give
-- the `authenticated` role permission to use the tables at all. Without them,
-- queries fail with "permission denied for table profiles" even though RLS
-- policies exist. Newer Supabase projects do not grant these automatically.
-- anon (signed-out visitors) gets nothing here.
-- email_outbox keeps its read-only grant from 0007.
-- Safe to run more than once.
-- ============================================================================

grant select, insert, update, delete on public.profiles          to authenticated;
grant select, insert, update, delete on public.departments       to authenticated;
grant select, insert, update, delete on public.shifts            to authenticated;
grant select, insert, update, delete on public.shift_assignments to authenticated;
grant select, insert, update, delete on public.shift_selections  to authenticated;
grant select on public.shift_capacity                            to authenticated;

revoke all on public.profiles, public.departments, public.shifts,
              public.shift_assignments, public.shift_selections from anon;
