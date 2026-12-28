-- =====================================================================
--  THIỆP TIỆC: Thôi nôi (mẫu 30–34) · Sinh nhật (35–39) · Sự kiện (40–44)
--  • Giá 99.000đ / thiệp (1 gói, hiện 1 năm), vẫn dùng thử 3 ngày
--  • Không dùng lượt miễn phí của gói cưới cho thiệp tiệc
--  • Cho phép chọn thiệp tiệc làm "thiệp mẫu quảng bá" (admin)
--  Chạy 1 lần trong Supabase → SQL Editor (project tqeezlymdpbsxhfgvhih)
-- =====================================================================

create or replace function public.tw_party_price()
returns bigint language sql immutable as $$ select 99000::bigint $$;

create or replace function public.tw_is_party(p_card text)
returns boolean language sql stable security definer set search_path = public as $$
  select coalesce((select (payload->>'templateId') ~ '^mau-(3[0-9]|4[0-4])$'
                     from public.wedding_cards where id = p_card), false)
$$;
revoke all on function public.tw_is_party(text) from public;

create or replace function public.create_order(p_plan text, p_card_id text, p_card_key text, p_acc_id text, p_acc_key text, p_device text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  v_acc   public.wedding_accounts%rowtype;
  v_has   boolean := false;
  v_hash  text;
  v_amt   bigint;
  v_code  text;
  v_card  public.wedding_cards%rowtype;
  v_chars text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  i int;
begin
  if p_plan not in ('le', 'caocap', 'vip') then raise exception 'invalid plan'; end if;
  if p_card_id is null then raise exception 'card required'; end if;
  if p_acc_id is null or p_acc_id !~ '^tk-[a-f0-9]{20}$' or coalesce(length(p_acc_key), 0) < 24 then
    raise exception 'invalid account';
  end if;
  v_hash := encode(sha256(convert_to(p_acc_key, 'UTF8')), 'hex');
  select * into v_acc from public.wedding_accounts where id = p_acc_id;
  if found then
    if v_acc.key_hash <> v_hash then raise exception 'forbidden'; end if;
    v_has := true;
  end if;
  if public.tw_device_check(p_acc_id, p_device) <> 'ok' then
    return jsonb_build_object('ok', false, 'error', 'device_limit');
  end if;

  select * into v_card from public.wedding_cards
   where id = p_card_id and status <> 'deleted'
     and edit_key_hash = encode(sha256(convert_to(coalesce(p_card_key, ''), 'UTF8')), 'hex');
  if not found then raise exception 'forbidden'; end if;
  if public.tw_bad_name(v_card.payload->>'groom') or public.tw_bad_name(v_card.payload->>'bride') then
    return jsonb_build_object('ok', false, 'error', 'bad_names');
  end if;

  -- Thiệp tiệc (thôi nôi · sinh nhật · sự kiện): chỉ 1 gói, giá riêng
  if public.tw_is_party(v_card.id) then
    if v_card.status = 'paid' then return jsonb_build_object('ok', false, 'error', 'already_paid'); end if;
    if p_plan <> 'le' then raise exception 'invalid plan'; end if;
    v_amt := public.tw_party_price();
  elsif v_card.status = 'paid' then
    -- Nâng cấp: chỉ trả phần chênh lệch giá niêm yết
    if public.tw_plan_rank(p_plan) <= public.tw_plan_rank(v_card.plan) then
      return jsonb_build_object('ok', false, 'error', 'already_paid');
    end if;
    v_amt := public.tw_plan_price(p_plan, false) - public.tw_plan_price(case when v_card.plan in ('caocap', 'vip') then v_card.plan else 'le' end, false);
  else
    if v_has and public.tw_couple_free(p_acc_id, p_card_id) is not null then
      return jsonb_build_object('ok', false, 'error', 'use_credits');
    end if;
    -- Khách cũ còn lượt Studio / Trọn Đời mua trước đây
    if v_has and ((v_acc.plan = 'vip' and public.tw_vip_free(p_acc_id, p_card_id))
               or (v_acc.plan = 'studio' and coalesce(v_acc.credits, 0) > 0)) then
      return jsonb_build_object('ok', false, 'error', 'use_credits');
    end if;
    v_amt := public.tw_plan_price(p_plan, p_plan = 'le' and v_has and public.tw_same_couple(p_acc_id, p_card_id));
  end if;

  select code into v_code from public.wedding_orders
   where status = 'pending' and plan = p_plan and amount = v_amt and account_id = p_acc_id
     and card_id = p_card_id and created_at > now() - interval '3 days'
   order by created_at desc limit 1;
  if v_code is not null then
    return jsonb_build_object('ok', true, 'code', v_code, 'amount', v_amt, 'plan', p_plan, 'upgrade', v_card.status = 'paid');
  end if;

  loop
    v_code := '';
    for i in 1..6 loop
      v_code := v_code || substr(v_chars, 1 + floor(random() * length(v_chars))::int, 1);
    end loop;
    exit when not exists (select 1 from public.wedding_orders where code = v_code)
          and not exists (select 1 from public.wedding_cards where upper(right(id, 6)) = v_code);
  end loop;

  insert into public.wedding_orders(code, plan, amount, card_id, card_edit_key, account_id, account_key_hash)
  values (v_code, p_plan, v_amt, p_card_id, p_card_key, p_acc_id, v_hash);
  return jsonb_build_object('ok', true, 'code', v_code, 'amount', v_amt, 'plan', p_plan, 'upgrade', v_card.status = 'paid');
end $$;

create or replace function public.tw_fulfill_order(p_code text, p_amount bigint, p_tx bigint)
returns text language plpgsql security definer set search_path = public as $$
declare
  o public.wedding_orders%rowtype;
  c public.wedding_cards%rowtype;
begin
  select * into o from public.wedding_orders where code = p_code for update;
  if not found then return null; end if;
  if o.status = 'paid' then return 'da_kich_hoat_truoc_do'; end if;
  if p_amount < o.amount then return 'thieu_tien'; end if;
  -- Đơn giá "thiệp thêm cùng cặp đôi" mà thiệp đã đổi sang cặp khác → phải trả đủ (chuyển khoản tự động)
  if p_tx is not null and o.plan = 'le' and o.card_id is not null
     and o.amount < public.tw_plan_price('le', false) and p_amount < public.tw_plan_price('le', false)
     and not exists (select 1 from public.wedding_cards where id = o.card_id and status = 'paid')
     and not public.tw_same_couple(o.account_id, o.card_id)
     and not (public.tw_is_party(o.card_id) and p_amount >= public.tw_party_price()) then
    return 'thieu_tien';
  end if;

  insert into public.wedding_accounts(id, key_hash, plan, credits)
  values (o.account_id, o.account_key_hash, 'le', 0)
  on conflict (id) do nothing;

  if o.card_id is not null then
    select * into c from public.wedding_cards where id = o.card_id for update;
    if found and c.status = 'paid' then
      -- Nâng cấp gói cho thiệp đã mua
      if public.tw_plan_rank(o.plan) > public.tw_plan_rank(c.plan) then
        update public.wedding_cards
           set plan = o.plan, price = coalesce(price, 0) + o.amount,
               expires_at = public.tw_plan_expiry(o.plan, coalesce(paid_at, now()))
         where id = o.card_id;
      end if;
      insert into public.wedding_account_cards(card_id, account_id, edit_key)
      values (o.card_id, o.account_id, o.card_edit_key) on conflict (card_id) do nothing;
    elsif found then
      perform public.tw_activate_card(o.card_id, o.card_edit_key, o.account_id, o.plan, o.amount);
    end if;
  end if;

  update public.wedding_accounts set updated_at = now() where id = o.account_id;
  update public.wedding_orders set status = 'paid', paid_at = now(), tx_id = p_tx where code = p_code;
  return 'da_kich_hoat';
end $$;

create or replace function public.card_offer(p_acc_id text, p_acc_key text, p_card_id text, p_card_key text)
returns jsonb language plpgsql stable security definer set search_path = public as $$
declare a public.wedding_accounts%rowtype; v_free text;
begin
  if not exists (select 1 from public.wedding_cards where id = p_card_id
                  and edit_key_hash = encode(sha256(convert_to(coalesce(p_card_key, ''), 'UTF8')), 'hex')) then
    return null;
  end if;
  select * into a from public.wedding_accounts
   where id = p_acc_id and key_hash = encode(sha256(convert_to(coalesce(p_acc_key, ''), 'UTF8')), 'hex');
  if not found then
    return jsonb_build_object('free', null, 'returning', false);
  end if;
  if public.tw_is_party(p_card_id) then
    return jsonb_build_object('free', null, 'returning', false, 'party', true);
  end if;
  v_free := public.tw_couple_free(a.id, p_card_id);
  if v_free is null and a.plan = 'vip' and public.tw_vip_free(a.id, p_card_id) then v_free := 'vip'; end if;
  if v_free is null and a.plan = 'studio' and coalesce(a.credits, 0) > 0 then v_free := 'studio'; end if;
  return jsonb_build_object('free', v_free, 'returning', public.tw_same_couple(a.id, p_card_id),
                            'credits', case when a.plan = 'studio' then a.credits end);
end $$;

create or replace function public.account_activate_card(p_acc_id text, p_acc_key text, p_card_id text, p_card_key text, p_device text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare a public.wedding_accounts%rowtype; v_plan text;
begin
  select * into a from public.wedding_accounts
   where id = p_acc_id and key_hash = encode(sha256(convert_to(coalesce(p_acc_key, ''), 'UTF8')), 'hex') for update;
  if not found then return jsonb_build_object('ok', false, 'error', 'forbidden'); end if;
  if public.tw_device_check(a.id, p_device) <> 'ok' then
    return jsonb_build_object('ok', false, 'error', 'device_limit');
  end if;
  if not exists (select 1 from public.wedding_cards
                  where id = p_card_id and status <> 'deleted'
                    and edit_key_hash = encode(sha256(convert_to(coalesce(p_card_key, ''), 'UTF8')), 'hex')) then
    return jsonb_build_object('ok', false, 'error', 'forbidden');
  end if;
  if exists (select 1 from public.wedding_cards where id = p_card_id and status = 'paid') then
    return jsonb_build_object('ok', true, 'already', true);
  end if;
  if exists (select 1 from public.wedding_cards where id = p_card_id
              and (public.tw_bad_name(payload->>'groom') or public.tw_bad_name(payload->>'bride'))) then
    return jsonb_build_object('ok', false, 'error', 'bad_names');
  end if;

  if public.tw_is_party(p_card_id) then
    return jsonb_build_object('ok', false, 'error', 'no_credits');
  end if;
  v_plan := public.tw_couple_free(a.id, p_card_id);
  if v_plan is not null then
    perform public.tw_activate_card(p_card_id, p_card_key, a.id, v_plan, 0);
    return jsonb_build_object('ok', true, 'plan', v_plan);
  end if;
  -- Khách cũ: Gói Trọn Đời / Studio mua trước đây
  if a.plan = 'vip' and public.tw_vip_free(a.id, p_card_id) then
    perform public.tw_activate_card(p_card_id, p_card_key, a.id, 'vip', 0);
    return jsonb_build_object('ok', true, 'plan', 'vip');
  end if;
  if a.plan = 'studio' and coalesce(a.credits, 0) > 0 then
    perform public.tw_activate_card(p_card_id, p_card_key, a.id, 'studio', 0);
    update public.wedding_accounts set credits = credits - 1, updated_at = now() where id = a.id;
    return jsonb_build_object('ok', true, 'plan', 'studio');
  end if;
  return jsonb_build_object('ok', false, 'error', 'no_credits');
end $$;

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
  if t !~ '^mau-([1-9]|[1-3][0-9]|4[0-6])$' then t := 'mau-1'; end if;
  insert into public.wedding_showcase(template_id, card_id) values (t, p_card)
  on conflict (template_id) do update set card_id = excluded.card_id, updated_at = now();
  return jsonb_build_object('ok', true, 'template', t);
end $$;

revoke all on function public.admin_set_showcase(text, text, boolean) from public;
grant execute on function public.admin_set_showcase(text, text, boolean) to anon, authenticated;

-- Trang "Thiệp của tôi": biết thiệp nào là thiệp tiệc
create or replace function public.account_get(p_acc_id text, p_acc_key text, p_device text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare a public.wedding_accounts%rowtype;
begin
  select * into a from public.wedding_accounts
   where id = p_acc_id and key_hash = encode(sha256(convert_to(coalesce(p_acc_key, ''), 'UTF8')), 'hex');
  if not found then return null; end if;
  if public.tw_device_check(a.id, p_device) <> 'ok' then
    return jsonb_build_object('error', 'device_limit');
  end if;
  return jsonb_build_object(
    'id', a.id, 'plan', a.plan, 'credits', a.credits, 'paid_cards', a.paid_cards,
    'next_price', public.tw_plan_price('le', a.paid_cards > 0),
    'cards', coalesce((
      select jsonb_agg(jsonb_build_object(
               'id', c.id, 'groom', c.payload->>'groom', 'bride', c.payload->>'bride', 'date', c.payload->>'date',
               'status', c.status, 'plan', c.plan, 'paid_at', c.paid_at, 'expires_at', c.expires_at,
               'edit_key', ac.edit_key, 'slug', to_jsonb(c)->>'slug', 'tpl', c.payload->>'templateId', 'nick', c.payload->>'nick') order by c.paid_at desc nulls last)
        from public.wedding_account_cards ac join public.wedding_cards c on c.id = ac.card_id
       where ac.account_id = a.id), '[]'::jsonb)
  );
end $$;

notify pgrst, 'reload schema';
