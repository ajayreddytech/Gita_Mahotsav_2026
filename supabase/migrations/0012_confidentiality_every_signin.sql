-- ============================================================================
-- 0012: the confidentiality agreement is accepted again at every sign-in.
-- accept_confidentiality() now records the time of THIS acceptance, instead of
-- keeping the first one. The dashboard compares that time with the account's
-- last sign-in and shows the agreement again when the sign-in is newer.
-- Safe to run more than once.
-- ============================================================================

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
  set confidentiality_accepted_at = now()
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
