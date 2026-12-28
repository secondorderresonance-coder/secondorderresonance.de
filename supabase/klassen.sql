-- =====================================================================
-- Second-Order Resonance: Konten ohne E-Mail (Anmelde-Code) und Klassen online
-- Nach supabase/setup.sql einmal komplett im Supabase SQL Editor ausführen (Run).
-- Mehrfaches Ausführen schadet nicht. Anleitung: docs/supabase-setup.md, Schritt 8
--
-- Schutz: Auf die Tabellen kann niemand direkt zugreifen (Row Level Security ohne Regeln).
-- Alles läuft über die Funktionen unten, und die prüfen immer, wer fragt:
--   * Kinder weisen sich mit ihrem geheimen Code aus (10 Zeichen, 50 Bit Zufall, gespeichert nur als Hash).
--   * Lehrkräfte sind mit E-Mail angemeldet und sehen nur ihre eigenen Klassen.
--   * Klassenmitglieder sehen einander nicht.
-- =====================================================================

create table if not exists public.kids (
  id         uuid primary key default gen_random_uuid(),
  code_hash  text not null unique,
  nick       text not null check (char_length(nick) between 1 and 30),
  grade      int check (grade between 1 and 13),
  progress   jsonb not null default '{}'::jsonb check (pg_column_size(progress) < 200000),
  made_by    uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.classes (
  id         uuid primary key default gen_random_uuid(),
  code       text not null unique,
  name       text not null check (char_length(name) between 1 and 40),
  grade      text check (char_length(grade) <= 40),
  teacher    uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
create table if not exists public.class_members (
  id        uuid primary key default gen_random_uuid(),
  class_id  uuid not null references public.classes (id) on delete cascade,
  kid_id    uuid references public.kids (id) on delete cascade,
  user_id   uuid references auth.users (id) on delete cascade,
  joined_at timestamptz not null default now(),
  check ((kid_id is null) <> (user_id is null)),
  unique (class_id, kid_id),
  unique (class_id, user_id)
);
create table if not exists public.class_assignments (
  id         uuid primary key default gen_random_uuid(),
  class_id   uuid not null references public.classes (id) on delete cascade,
  topic      text not null check (topic ~ '^[A-Z0-9-]{2,24}$'),
  title      text not null default '' check (char_length(title) <= 120),
  link       text check (link ~ '^liste\.html#l=[A-Za-z0-9_-]+$' and char_length(link) <= 8000),
  due        date,
  created_at timestamptz not null default now()
);
create index if not exists class_members_kid on public.class_members (kid_id);
create index if not exists class_members_user on public.class_members (user_id);
create index if not exists classes_teacher on public.classes (teacher);
create index if not exists class_assignments_class on public.class_assignments (class_id);

alter table public.kids enable row level security;
alter table public.classes enable row level security;
alter table public.class_members enable row level security;
alter table public.class_assignments enable row level security;
revoke all on table public.kids, public.classes, public.class_members, public.class_assignments from anon, authenticated;

-- ---------- Hilfsfunktionen (von außen nicht aufrufbar) ----------
create or replace function public.sor_code(n int) returns text language plpgsql volatile set search_path = public, pg_temp as $$
declare a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; b bytea; r text := ''; i int;
begin
  -- Byte 0 bis 5 einer Zufalls-UUID sind reiner Zufall, 256 ist durch 32 teilbar: alle Zeichen gleich wahrscheinlich
  while char_length(r) < n loop
    b := uuid_send(gen_random_uuid());
    for i in 0..5 loop r := r || substr(a, get_byte(b, i) % 32 + 1, 1); end loop;
  end loop;
  return left(r, n);
end $$;
create or replace function public.sor_hash(c text) returns text language sql immutable set search_path = public, pg_temp as $$
  select encode(sha256(convert_to('sor:' || upper(regexp_replace(coalesce(c, ''), '[^A-Za-z0-9]', '', 'g')), 'UTF8')), 'hex')
$$;
create or replace function public.sor_nick(n text) returns text language sql immutable set search_path = public, pg_temp as $$
  select left(btrim(regexp_replace(coalesce(n, ''), '[<>[:cntrl:]]', '', 'g')), 30)
$$;
create or replace function public.sor_kid(c text) returns uuid language sql stable security definer set search_path = public, pg_temp as $$
  select id from public.kids where code_hash = public.sor_hash(c)
$$;
create or replace function public.sor_new_kid(p_nick text, p_grade int, p_by uuid) returns table (kid uuid, code text) language plpgsql security definer set search_path = public, pg_temp as $$
begin
  code := public.sor_code(10);
  insert into public.kids (code_hash, nick, grade, made_by)
  values (public.sor_hash(code), public.sor_nick(p_nick), case when p_grade between 1 and 13 then p_grade end, p_by) returning id into kid;
  return next;
end $$;
create or replace function public.sor_classes_of(p_kid uuid, p_user uuid) returns jsonb language sql stable security definer set search_path = public, pg_temp as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'name', c.name, 'grade', c.grade, 'code', c.code,
    'assignments', (select coalesce(jsonb_agg(jsonb_build_object('id', a.id, 'topicId', a.topic, 'title', a.title, 'link', a.link, 'due', a.due) order by a.created_at), '[]'::jsonb) from public.class_assignments a where a.class_id = c.id)
  ) order by m.joined_at), '[]'::jsonb)
  from public.class_members m join public.classes c on c.id = m.class_id
  where (p_kid is not null and m.kid_id = p_kid) or (p_user is not null and m.user_id = p_user)
$$;
create or replace function public.sor_own_class(p_id uuid) returns void language plpgsql stable security definer set search_path = public, pg_temp as $$
begin
  if auth.uid() is null or not exists (select 1 from public.classes where id = p_id and teacher = auth.uid()) then raise exception 'not allowed'; end if;
end $$;
create or replace function public.sor_join(p_class text, p_kid uuid, p_user uuid) returns jsonb language plpgsql security definer set search_path = public, pg_temp as $$
declare c public.classes;
begin
  select * into c from public.classes where code = upper(btrim(coalesce(p_class, '')));
  if c.id is null then return null; end if;
  if (select count(*) from public.class_members where class_id = c.id) >= 60 then raise exception 'class full'; end if;
  insert into public.class_members (class_id, kid_id, user_id) values (c.id, p_kid, p_user) on conflict do nothing;
  return jsonb_build_object('id', c.id, 'name', c.name);
end $$;

-- ---------- Kinder: Konto ohne E-Mail ----------
create or replace function public.kid_create(p_nick text, p_grade int default null) returns text language plpgsql security definer set search_path = public, pg_temp as $$
declare r record;
begin
  if char_length(public.sor_nick(p_nick)) < 1 then raise exception 'nick'; end if;
  -- Schutz gegen massenhaftes Anlegen
  if (select count(*) from public.kids where made_by is null and created_at > now() - interval '1 hour') >= 1000 then raise exception 'busy'; end if;
  -- Aufräumen: Konten, die 24 Monate nicht benutzt wurden, werden gelöscht
  delete from public.kids where updated_at < now() - interval '24 months';
  select * into r from public.sor_new_kid(p_nick, p_grade, null);
  return r.code;
end $$;
create or replace function public.kid_load(p_code text) returns jsonb language plpgsql stable security definer set search_path = public, pg_temp as $$
declare k public.kids;
begin
  select * into k from public.kids where id = public.sor_kid(p_code);
  if k.id is null then return null; end if;
  return jsonb_build_object('id', k.id, 'nick', k.nick, 'grade', k.grade, 'progress', k.progress, 'classes', public.sor_classes_of(k.id, null));
end $$;
create or replace function public.kid_save(p_code text, p_progress jsonb, p_nick text default null, p_grade int default null) returns boolean language plpgsql security definer set search_path = public, pg_temp as $$
begin
  update public.kids set progress = coalesce(p_progress, progress), nick = case when char_length(public.sor_nick(p_nick)) > 0 then public.sor_nick(p_nick) else nick end,
    grade = case when p_grade between 1 and 13 then p_grade else grade end, updated_at = now() where id = public.sor_kid(p_code);
  return found;
end $$;
create or replace function public.kid_delete(p_code text) returns boolean language plpgsql security definer set search_path = public, pg_temp as $$
begin delete from public.kids where id = public.sor_kid(p_code); return found; end $$;
create or replace function public.kid_join(p_code text, p_class text) returns jsonb language plpgsql security definer set search_path = public, pg_temp as $$
declare k uuid := public.sor_kid(p_code);
begin if k is null then raise exception 'not allowed'; end if; return public.sor_join(p_class, k, null); end $$;
create or replace function public.kid_leave(p_code text, p_id uuid) returns boolean language plpgsql security definer set search_path = public, pg_temp as $$
begin delete from public.class_members where class_id = p_id and kid_id = public.sor_kid(p_code); return found; end $$;

-- ---------- Lernende mit E-Mail-Konto ----------
create or replace function public.class_join(p_class text) returns jsonb language plpgsql security definer set search_path = public, pg_temp as $$
begin if auth.uid() is null then raise exception 'not allowed'; end if; return public.sor_join(p_class, null, auth.uid()); end $$;
create or replace function public.class_leave(p_id uuid) returns boolean language plpgsql security definer set search_path = public, pg_temp as $$
begin delete from public.class_members where class_id = p_id and user_id = auth.uid(); return found; end $$;
create or replace function public.my_classes() returns jsonb language sql stable security definer set search_path = public, pg_temp as $$
  select case when auth.uid() is null then '[]'::jsonb else public.sor_classes_of(null, auth.uid()) end
$$;

-- ---------- Lehrkräfte ----------
create or replace function public.class_create(p_name text, p_grade text default null) returns jsonb language plpgsql security definer set search_path = public, pg_temp as $$
declare c public.classes; v text;
begin
  if not exists (select 1 from public.profiles where id = auth.uid() and role = 'lehrkraft') then raise exception 'not allowed'; end if;
  if (select count(*) from public.classes where teacher = auth.uid()) >= 40 then raise exception 'too many classes'; end if;
  loop v := public.sor_code(6); exit when not exists (select 1 from public.classes where code = v); end loop;
  insert into public.classes (code, name, grade, teacher) values (v, left(coalesce(nullif(btrim(regexp_replace(p_name, '[<>[:cntrl:]]', '', 'g')), ''), 'Klasse'), 40), left(p_grade, 40), auth.uid()) returning * into c;
  return jsonb_build_object('id', c.id, 'code', c.code, 'name', c.name);
end $$;
create or replace function public.class_delete(p_id uuid) returns boolean language plpgsql security definer set search_path = public, pg_temp as $$
begin perform public.sor_own_class(p_id); delete from public.classes where id = p_id; return found; end $$;
create or replace function public.class_assign(p_id uuid, p_topic text, p_title text, p_due date default null, p_link text default null) returns uuid language plpgsql security definer set search_path = public, pg_temp as $$
declare a uuid;
begin
  perform public.sor_own_class(p_id);
  if (select count(*) from public.class_assignments where class_id = p_id) >= 60 then raise exception 'too many assignments'; end if;
  insert into public.class_assignments (class_id, topic, title, due, link) values (p_id, p_topic, left(coalesce(p_title, ''), 120), p_due, p_link) returning id into a;
  return a;
end $$;
create or replace function public.class_unassign(p_id uuid, p_assignment uuid) returns boolean language plpgsql security definer set search_path = public, pg_temp as $$
begin perform public.sor_own_class(p_id); delete from public.class_assignments where class_id = p_id and id = p_assignment; return found; end $$;
create or replace function public.class_remove_member(p_id uuid, p_member uuid) returns boolean language plpgsql security definer set search_path = public, pg_temp as $$
begin perform public.sor_own_class(p_id); delete from public.class_members where class_id = p_id and id = p_member; return found; end $$;
-- Legt Kinderkonten für eine Klasse an. Die Codes werden nur hier einmal ausgegeben.
create or replace function public.class_add_kids(p_id uuid, p_names text[]) returns jsonb language plpgsql security definer set search_path = public, pg_temp as $$
declare n text; r record; g int; res jsonb := '[]'::jsonb;
begin
  perform public.sor_own_class(p_id);
  if coalesce(array_length(p_names, 1), 0) > 40 or (select count(*) from public.class_members where class_id = p_id) + coalesce(array_length(p_names, 1), 0) > 60 then raise exception 'class full'; end if;
  if (select count(*) from public.kids where made_by = auth.uid() and created_at > now() - interval '1 day') + coalesce(array_length(p_names, 1), 0) > 400 then raise exception 'busy'; end if;
  select case when grade ~ '^([1-9]|1[0-3])$' then grade::int end into g from public.classes where id = p_id;
  foreach n in array coalesce(p_names, '{}'::text[]) loop
    continue when char_length(public.sor_nick(n)) < 1;
    select * into r from public.sor_new_kid(n, g, auth.uid());
    insert into public.class_members (class_id, kid_id) values (p_id, r.kid);
    res := res || jsonb_build_object('nick', public.sor_nick(n), 'code', r.code);
  end loop;
  return res;
end $$;
-- Neuer Code, wenn ein Kind seinen vergessen hat. Nur für Konten, die diese Lehrkraft selbst angelegt hat.
create or replace function public.class_new_code(p_id uuid, p_member uuid) returns text language plpgsql security definer set search_path = public, pg_temp as $$
declare v text := public.sor_code(10);
begin
  perform public.sor_own_class(p_id);
  update public.kids set code_hash = public.sor_hash(v) where made_by = auth.uid() and id = (select kid_id from public.class_members where id = p_member and class_id = p_id);
  if not found then return null; end if;
  return v;
end $$;
-- Eigene Klassen mit Mitgliedern und Lernstand. Von Mitgliedern gibt es nur Anzeigename und Lernzahlen, keine E-Mail-Adresse.
create or replace function public.class_list() returns jsonb language sql stable security definer set search_path = public, pg_temp as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'name', c.name, 'grade', c.grade, 'code', c.code, 'createdAt', c.created_at,
    'assignments', (select coalesce(jsonb_agg(jsonb_build_object('id', a.id, 'topicId', a.topic, 'title', a.title, 'link', a.link, 'due', a.due) order by a.created_at), '[]'::jsonb) from public.class_assignments a where a.class_id = c.id),
    'members', (select coalesce(jsonb_agg(jsonb_build_object('id', m.id, 'name', coalesce(k.nick, nullif(p.display_name, ''), 'Ohne Namen'), 'own', coalesce(k.made_by = auth.uid(), false),
        'progress', (select coalesce(jsonb_object_agg(e.key, e.value), '{}'::jsonb) from jsonb_each(coalesce(k.progress, p.progress, '{}'::jsonb)) e where e.key in ('xp', 'goal', 'daily', 'streak', 'badges', 'mastery', 'stats')))), '[]'::jsonb)
      from public.class_members m left join public.kids k on k.id = m.kid_id left join public.profiles p on p.id = m.user_id where m.class_id = c.id)
  ) order by c.created_at), '[]'::jsonb)
  from public.classes c where c.teacher = auth.uid()
$$;

-- ---------- Rechte: Hilfsfunktionen sperren, nur die Schnittstelle freigeben ----------
revoke all on function public.sor_code(int), public.sor_hash(text), public.sor_nick(text), public.sor_kid(text), public.sor_new_kid(text, int, uuid), public.sor_classes_of(uuid, uuid), public.sor_own_class(uuid), public.sor_join(text, uuid, uuid) from public, anon, authenticated;
revoke all on function public.kid_create(text, int), public.kid_load(text), public.kid_save(text, jsonb, text, int), public.kid_delete(text), public.kid_join(text, text), public.kid_leave(text, uuid) from public;
revoke all on function public.class_join(text), public.class_leave(uuid), public.my_classes(), public.class_create(text, text), public.class_delete(uuid), public.class_assign(uuid, text, text, date, text), public.class_unassign(uuid, uuid), public.class_remove_member(uuid, uuid), public.class_add_kids(uuid, text[]), public.class_new_code(uuid, uuid), public.class_list() from public, anon;
grant execute on function public.kid_create(text, int), public.kid_load(text), public.kid_save(text, jsonb, text, int), public.kid_delete(text), public.kid_join(text, text), public.kid_leave(text, uuid) to anon, authenticated;
grant execute on function public.class_join(text), public.class_leave(uuid), public.my_classes(), public.class_create(text, text), public.class_delete(uuid), public.class_assign(uuid, text, text, date, text), public.class_unassign(uuid, uuid), public.class_remove_member(uuid, uuid), public.class_add_kids(uuid, text[]), public.class_new_code(uuid, uuid), public.class_list() to authenticated;
-- PostgREST soll die neuen Funktionen sofort kennen
notify pgrst, 'reload schema';
