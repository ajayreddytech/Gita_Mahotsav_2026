-- ============================================================================
-- 0013: live sync of a volunteer's own shifts across all their devices.
-- Each change to shift_selections or shift_assignments sends a private
-- broadcast to that volunteer's own channel ("my-shifts:<user id>"). A policy
-- on realtime.messages lets a volunteer receive only their own channel, so no
-- one can listen to another volunteer's changes. The message carries no
-- personal data; the browser reloads the volunteer's own rows when it arrives.
-- Safe to run more than once.
-- ============================================================================

create or replace function public.broadcast_my_shifts()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user uuid;
begin
  if TG_OP = 'DELETE' then
    v_user := old.user_id;
  else
    v_user := new.user_id;
  end if;

  begin
    perform realtime.send(
      jsonb_build_object('table', TG_TABLE_NAME, 'op', TG_OP),
      'my_shifts_changed',
      'my-shifts:' || v_user::text,
      true
    );
  exception when undefined_function or invalid_schema_name then
    null; -- Realtime not available: the browser's fallback refresh still keeps things current.
  end;

  return coalesce(new, old);
end;
$$;

drop trigger if exists trg_my_shifts_selections on public.shift_selections;
create trigger trg_my_shifts_selections
  after insert or update or delete on public.shift_selections
  for each row execute function public.broadcast_my_shifts();

drop trigger if exists trg_my_shifts_assignments on public.shift_assignments;
create trigger trg_my_shifts_assignments
  after insert or update or delete on public.shift_assignments
  for each row execute function public.broadcast_my_shifts();

-- Only a signed-in volunteer can receive broadcasts on their own channel.
drop policy if exists my_shifts_receive on realtime.messages;
create policy my_shifts_receive on realtime.messages
  for select to authenticated
  using (
    extension = 'broadcast'
    and (select realtime.topic()) = 'my-shifts:' || (select auth.uid())::text
  );
