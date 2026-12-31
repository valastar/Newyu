-- NEWYU · Parte 3: turno de tarde y onboarding
begin;

alter table public.habits drop constraint habits_moment_check;
alter table public.habits add constraint habits_moment_check
  check (moment in ('morning', 'afternoon', 'night'));

-- Guarda todo el onboarding junto: o se guarda completo o nada
create function public.finish_onboarding(p_name text, p_goal text, p_habits jsonb)
returns void
language plpgsql
security invoker
set search_path = ''
as $$
begin
  update public.profiles
  set name = coalesce(nullif(left(btrim(p_name), 60), ''), name), onboarded = true
  where id = auth.uid() and not onboarded;
  if not found then return; end if;

  if btrim(coalesce(p_goal, '')) <> '' then
    insert into public.goals (title) values (left(btrim(p_goal), 120));
  end if;

  insert into public.habits (title, moment)
  select left(btrim(h ->> 'title'), 120), h ->> 'moment'
  from jsonb_array_elements(coalesce(p_habits, '[]'::jsonb)) h
  where btrim(h ->> 'title') <> '';
end;
$$;

revoke execute on function public.finish_onboarding(text, text, jsonb) from public, anon;
grant execute on function public.finish_onboarding(text, text, jsonb) to authenticated;

commit;
