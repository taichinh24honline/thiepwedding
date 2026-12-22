create or replace function public.admin_set_showcase(p_key text, p_card text, p_on boolean)
returns jsonb language plpgsql security definer set search_path = public as $$
declare t text;
begin
  if not public.wedding_admin_ok(p_key) then raise exception 'bad key'; end if;
  if not coalesce(p_on, true) then
    delete from public.wedding_showcase where card_id = p_card;
    return jsonb_build_object('ok', true, 'removed', true);
  end if;
  select coalesce(nullif(payload->>'templateId', ''), 'mau-1') into t
    from public.wedding_cards where id = p_card and status = 'paid';
  if t is null then raise exception 'not found'; end if;
  if t !~ '^mau-([1-9]|1[0-9]|2[0-8])$' then t := 'mau-1'; end if;
  insert into public.wedding_showcase(template_id, card_id) values (t, p_card)
  on conflict (template_id) do update set card_id = excluded.card_id, updated_at = now();
  return jsonb_build_object('ok', true, 'template', t);
end $$;
revoke all on function public.admin_set_showcase(text, text, boolean) from public;
grant execute on function public.admin_set_showcase(text, text, boolean) to anon, authenticated;

notify pgrst, 'reload schema';
