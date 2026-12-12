-- ThiepWedding: initial production data model (Supabase / PostgreSQL)
create extension if not exists pgcrypto;
create table if not exists public.invitations (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  slug text not null unique,
  template_id text not null check (template_id in ('ivory-gold','rose-romance','black-luxury','korean-beige','red-tradition','garden-wedding')),
  groom_name text not null,
  bride_name text not null,
  wedding_date date not null,
  wedding_time time,
  venue_name text not null,
  venue_address text,
  message text,
  cover_path text,
  gallery_paths text[] not null default '{}',
  music_url text,
  map_url text,
  bank_name text,
  bank_account_name text,
  bank_account_number text,
  status text not null default 'draft' check (status in ('draft','pending_payment','published','expired','cancelled')),
  published_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.rsvps (
  id uuid primary key default gen_random_uuid(),
  invitation_id uuid not null references public.invitations(id) on delete cascade,
  guest_name text not null,
  attendance text not null check (attendance in ('yes','no','maybe')),
  guest_count integer not null default 1 check (guest_count between 1 and 20),
  note text,
  created_at timestamptz not null default now()
);
create index if not exists invitations_owner_idx on public.invitations(owner_id, updated_at desc);
create index if not exists invitations_slug_idx on public.invitations(slug);
create index if not exists rsvps_invitation_idx on public.rsvps(invitation_id, created_at desc);
alter table public.invitations enable row level security;
alter table public.rsvps enable row level security;
-- Owners may manage only their invitations.
create policy "owners read own invitations" on public.invitations for select to authenticated using (auth.uid() = owner_id);
create policy "owners create invitations" on public.invitations for insert to authenticated with check (auth.uid() = owner_id);
create policy "owners update own invitations" on public.invitations for update to authenticated using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create policy "owners delete own invitations" on public.invitations for delete to authenticated using (auth.uid() = owner_id);
-- Public published, non-expired invitation lookup is intended to be exposed through a server/Edge Function.
-- Do not add anonymous direct SELECT on the full invitations table: it contains private owner/payment fields.
create policy "owners read RSVPs for own invitations" on public.rsvps for select to authenticated using (exists(select 1 from public.invitations i where i.id = invitation_id and i.owner_id = auth.uid()));
-- Public RSVP inserts should be implemented through a rate-limited Edge Function to prevent spam.
