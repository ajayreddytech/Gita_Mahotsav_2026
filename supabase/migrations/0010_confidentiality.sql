-- ============================================================================
-- 0010: Confidentiality agreement for the private event.
--   1. Adds profiles.confidentiality_accepted_at (null = not accepted yet).
--   2. Adds accept_confidentiality(), which lets a signed-in volunteer record
--      their own acceptance. It sets only that column, for the caller's row.
-- Safe to run more than once.
-- ============================================================================

alter table public.profiles
  add column if not exists confidentiality_accepted_at timestamptz;

create or replace function public.accept_confidentiality()
returns timestamptz
language plpgsql
security definer
set search_path = public
as $$
declare
  v_at timestamptz;
begin
  if auth.uid() is null then
    raise exception 'NOT_AUTHENTICATED' using errcode = '42501';
  end if;

  update public.profiles
  set confidentiality_accepted_at = coalesce(confidentiality_accepted_at, now())
  where id = auth.uid()
  returning confidentiality_accepted_at into v_at;

  if v_at is null then
    raise exception 'PROFILE_NOT_FOUND' using errcode = 'P0002';
  end if;

  return v_at;
end;
$$;

revoke all on function public.accept_confidentiality() from public, anon;
grant execute on function public.accept_confidentiality() to authenticated;
