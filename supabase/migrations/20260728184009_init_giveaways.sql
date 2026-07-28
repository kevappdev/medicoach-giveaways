-- Giveaways and contest entries

create extension if not exists "pgcrypto";

create table public.giveaways (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  description text,
  prize_description text,
  starts_at timestamptz,
  ends_at timestamptz,
  is_active boolean not null default true,
  whatsapp_url text,
  instagram_url text,
  website_url text,
  hero_image_url text,
  created_at timestamptz not null default now(),
  constraint giveaways_slug_format check (slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$')
);

create table public.entries (
  id uuid primary key default gen_random_uuid(),
  giveaway_id uuid not null references public.giveaways (id) on delete cascade,
  email text not null,
  newsletter_consent boolean not null default false,
  created_at timestamptz not null default now(),
  constraint entries_email_format check (
    email ~* '^[A-Z0-9._%+\-]+@[A-Z0-9.\-]+\.[A-Z]{2,}$'
  ),
  constraint entries_giveaway_email_unique unique (giveaway_id, email)
);

create index entries_giveaway_id_idx on public.entries (giveaway_id);
create index giveaways_active_window_idx on public.giveaways (is_active, starts_at, ends_at);

-- Normalize email to lowercase before insert/update
create or replace function public.normalize_entry_email()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  new.email := lower(trim(new.email));
  return new;
end;
$$;

create trigger entries_normalize_email
before insert or update of email on public.entries
for each row
execute function public.normalize_entry_email();

alter table public.giveaways enable row level security;
alter table public.entries enable row level security;

create policy "Public can read active giveaways"
on public.giveaways
for select
to anon, authenticated
using (
  is_active = true
  and (starts_at is null or starts_at <= now())
  and (ends_at is null or ends_at >= now())
);

-- WITH CHECK uses giveaways SELECT RLS: only currently joinable giveaways are visible
create policy "Public can insert entries for joinable giveaways"
on public.entries
for insert
to anon, authenticated
with check (
  exists (
    select 1
    from public.giveaways g
    where g.id = giveaway_id
  )
);

-- Seed sample giveaways
insert into public.giveaways (
  slug,
  title,
  description,
  prize_description,
  starts_at,
  ends_at,
  is_active,
  whatsapp_url,
  instagram_url,
  website_url
) values
(
  'fruehjahrs-check',
  'Frühjahrs-Check Gewinnspiel',
  'Sichere dir deinen Platz im Lostopf und gewinne ein persönliches Coaching-Paket von TMSMediCoach.',
  '1x 3-Monats-Coaching inkl. Bewegungsanalyse',
  now() - interval '1 day',
  now() + interval '60 days',
  true,
  'https://chat.whatsapp.com/BdIwG82wD94K38jbHdlOmy',
  'https://www.instagram.com/',
  'https://tmsmedicoach.de'
),
(
  'sommer-challenge',
  'Sommer-Challenge',
  'Mach mit bei unserer Sommer-Challenge und gewinne Trainings-Equipment für dein Home-Workout.',
  '1x Premium Trainings-Set',
  now() - interval '1 day',
  now() + interval '90 days',
  true,
  'https://chat.whatsapp.com/BdIwG82wD94K38jbHdlOmy',
  'https://www.instagram.com/',
  'https://tmsmedicoach.de'
);
