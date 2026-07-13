-- Approve Social — initial multi-tenant schema
create extension if not exists pgcrypto;

create type public.member_role as enum ('owner','admin','editor','viewer');
create type public.post_status as enum ('draft','ready_for_review','sent_for_approval','changes_requested','approved','scheduled','published','archived');
create type public.post_platform as enum ('instagram_feed','instagram_reel','instagram_story','tiktok','linkedin','facebook','youtube_shorts','other');
create type public.approval_decision as enum ('approved','changes_requested');
create type public.subscription_plan as enum ('starter','agency','pro');

create table public.agencies (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 100),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  logo_path text,
  brand_color text not null default '#111111' check (brand_color ~ '^#[0-9A-Fa-f]{6}$'),
  email_sender_name text,
  custom_domain text unique,
  onboarding_completed boolean not null default false,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '', avatar_path text,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table public.agency_members (
  id uuid primary key default gen_random_uuid(), agency_id uuid not null references public.agencies(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade, role public.member_role not null default 'editor',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique(agency_id,user_id)
);

create table public.clients (
  id uuid primary key default gen_random_uuid(), agency_id uuid not null references public.agencies(id) on delete cascade,
  name text not null, logo_path text, brand_color text default '#111111', contact_name text, contact_email text,
  portal_token_hash text not null default encode(digest(gen_random_uuid()::text,'sha256'),'hex'), archived_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table public.client_users (
  id uuid primary key default gen_random_uuid(), client_id uuid not null references public.clients(id) on delete cascade,
  user_id uuid references public.users(id) on delete cascade, email text not null, invited_at timestamptz not null default now(), last_accessed_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(), unique(client_id,email)
);

create table public.posts (
  id uuid primary key default gen_random_uuid(), agency_id uuid not null references public.agencies(id) on delete cascade,
  client_id uuid not null references public.clients(id) on delete cascade, title text not null,
  platform public.post_platform not null, caption text not null default '', publish_at timestamptz,
  status public.post_status not null default 'draft', internal_notes text, version integer not null default 1 check(version>0),
  owner_user_id uuid references public.users(id) on delete set null, approval_token_hash text,
  reminders_enabled boolean not null default true, first_sent_at timestamptz, last_reminder_at timestamptz, reminder_count integer not null default 0,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table public.post_media (
  id uuid primary key default gen_random_uuid(), post_id uuid not null references public.posts(id) on delete cascade,
  storage_path text not null, file_name text not null, mime_type text not null check(mime_type in ('image/jpeg','image/png','image/webp','video/mp4','video/quicktime')),
  size_bytes bigint not null check(size_bytes>0 and size_bytes<=262144000), width integer, height integer, sort_order smallint not null default 0,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table public.comments (
  id uuid primary key default gen_random_uuid(), post_id uuid not null references public.posts(id) on delete cascade,
  author_user_id uuid references public.users(id) on delete set null, client_user_id uuid references public.client_users(id) on delete set null,
  parent_id uuid references public.comments(id) on delete cascade, body text not null check(char_length(body) between 1 and 3000), read_at timestamptz,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  check ((author_user_id is not null)::int + (client_user_id is not null)::int = 1)
);

create table public.approvals (
  id uuid primary key default gen_random_uuid(), post_id uuid not null references public.posts(id) on delete cascade,
  client_user_id uuid references public.client_users(id) on delete set null, decision public.approval_decision not null, comment text,
  ip_hash text, user_agent text, created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  check(decision <> 'changes_requested' or nullif(trim(comment),'') is not null)
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(), agency_id uuid not null references public.agencies(id) on delete cascade,
  user_id uuid references public.users(id) on delete cascade, type text not null, title text not null, body text, entity_type text, entity_id uuid,
  read_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(), agency_id uuid not null unique references public.agencies(id) on delete cascade,
  polar_customer_id text unique, polar_subscription_id text unique, polar_product_id text, plan public.subscription_plan not null default 'starter',
  status text not null default 'trialing', trial_ends_at timestamptz default (now()+interval '14 days'), current_period_end timestamptz, cancel_at_period_end boolean not null default false,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table public.activity_logs (
  id uuid primary key default gen_random_uuid(), agency_id uuid not null references public.agencies(id) on delete cascade,
  actor_user_id uuid references public.users(id) on delete set null, action text not null, entity_type text not null, entity_id uuid, metadata jsonb not null default '{}',
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create index agency_members_user_idx on public.agency_members(user_id);
create index clients_agency_idx on public.clients(agency_id) where archived_at is null;
create index posts_agency_status_idx on public.posts(agency_id,status);
create index posts_client_publish_idx on public.posts(client_id,publish_at);
create index posts_approval_token_idx on public.posts(approval_token_hash) where approval_token_hash is not null;
create index comments_post_created_idx on public.comments(post_id,created_at);
create index notifications_user_unread_idx on public.notifications(user_id,created_at desc) where read_at is null;
create index activity_agency_created_idx on public.activity_logs(agency_id,created_at desc);

create or replace function public.set_updated_at() returns trigger language plpgsql security invoker set search_path='' as $$ begin new.updated_at=now(); return new; end $$;
do $$ declare t text; begin foreach t in array array['agencies','users','agency_members','clients','client_users','posts','post_media','comments','approvals','notifications','subscriptions','activity_logs'] loop execute format('create trigger set_%I_updated_at before update on public.%I for each row execute function public.set_updated_at()',t,t); end loop; end $$;

create or replace function public.current_agency_ids() returns setof uuid language sql stable security definer set search_path='' as $$ select agency_id from public.agency_members where user_id=auth.uid() $$;
create or replace function public.is_agency_admin(p_agency_id uuid) returns boolean language sql stable security definer set search_path='' as $$ select exists(select 1 from public.agency_members where agency_id=p_agency_id and user_id=auth.uid() and role in ('owner','admin')) $$;
create or replace function public.can_access_client(p_client_id uuid) returns boolean language sql stable security definer set search_path='' as $$ select exists(select 1 from public.clients c where c.id=p_client_id and (c.agency_id in(select public.current_agency_ids()) or exists(select 1 from public.client_users cu where cu.client_id=c.id and cu.user_id=auth.uid()))) $$;
create or replace function public.can_access_post(p_post_id uuid) returns boolean language sql stable security definer set search_path='' as $$ select exists(select 1 from public.posts p where p.id=p_post_id and (p.agency_id in(select public.current_agency_ids()) or public.can_access_client(p.client_id))) $$;

alter table public.agencies enable row level security; alter table public.users enable row level security; alter table public.agency_members enable row level security;
alter table public.clients enable row level security; alter table public.client_users enable row level security; alter table public.posts enable row level security;
alter table public.post_media enable row level security; alter table public.comments enable row level security; alter table public.approvals enable row level security;
alter table public.notifications enable row level security; alter table public.subscriptions enable row level security; alter table public.activity_logs enable row level security;

create policy agencies_select on public.agencies for select using(id in(select public.current_agency_ids()));
create policy agencies_update on public.agencies for update using(public.is_agency_admin(id));
create policy users_select on public.users for select using(id=auth.uid() or exists(select 1 from public.agency_members a join public.agency_members b using(agency_id) where a.user_id=auth.uid() and b.user_id=users.id));
create policy users_update on public.users for update using(id=auth.uid());
create policy members_select on public.agency_members for select using(agency_id in(select public.current_agency_ids()));
create policy members_manage on public.agency_members for all using(public.is_agency_admin(agency_id)) with check(public.is_agency_admin(agency_id));
create policy clients_select on public.clients for select using(agency_id in(select public.current_agency_ids()) or exists(select 1 from public.client_users where client_id=clients.id and user_id=auth.uid()));
create policy clients_insert on public.clients for insert with check(agency_id in(select public.current_agency_ids()));
create policy clients_update on public.clients for update using(agency_id in(select public.current_agency_ids()));
create policy client_users_select on public.client_users for select using(public.can_access_client(client_id));
create policy client_users_manage on public.client_users for all using(exists(select 1 from public.clients c where c.id=client_id and public.is_agency_admin(c.agency_id)));
create policy posts_select on public.posts for select using(agency_id in(select public.current_agency_ids()) or public.can_access_client(client_id));
create policy posts_write on public.posts for all using(agency_id in(select public.current_agency_ids())) with check(agency_id in(select public.current_agency_ids()));
create policy media_select on public.post_media for select using(public.can_access_post(post_id));
create policy media_write on public.post_media for all using(exists(select 1 from public.posts p where p.id=post_id and p.agency_id in(select public.current_agency_ids())));
create policy comments_select on public.comments for select using(public.can_access_post(post_id));
create policy comments_insert on public.comments for insert with check(public.can_access_post(post_id) and (author_user_id=auth.uid() or client_user_id in(select id from public.client_users where user_id=auth.uid())));
create policy approvals_select on public.approvals for select using(public.can_access_post(post_id));
create policy approvals_insert on public.approvals for insert with check(public.can_access_post(post_id));
create policy notifications_own on public.notifications for all using(user_id=auth.uid()) with check(user_id=auth.uid());
create policy subscriptions_select on public.subscriptions for select using(agency_id in(select public.current_agency_ids()));
create policy activity_select on public.activity_logs for select using(agency_id in(select public.current_agency_ids()));

create or replace function public.record_approval(p_post_id uuid,p_decision public.approval_decision,p_comment text default null) returns uuid language plpgsql security definer set search_path='' as $$
declare v_client_user uuid; v_id uuid; begin
 if not public.can_access_post(p_post_id) then raise exception 'access denied'; end if;
 if p_decision='changes_requested' and nullif(trim(p_comment),'') is null then raise exception 'comment required'; end if;
 select cu.id into v_client_user from public.client_users cu join public.posts p on p.client_id=cu.client_id where p.id=p_post_id and cu.user_id=auth.uid() limit 1;
 insert into public.approvals(post_id,client_user_id,decision,comment) values(p_post_id,v_client_user,p_decision,p_comment) returning id into v_id;
 update public.posts set status=case when p_decision='approved' then 'approved'::public.post_status else 'changes_requested'::public.post_status end where id=p_post_id;
 return v_id;
end $$;

create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path='' as $$ begin insert into public.users(id,full_name) values(new.id,coalesce(new.raw_user_meta_data->>'full_name','')); return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('post-media','post-media',false,262144000,array['image/jpeg','image/png','image/webp','video/mp4','video/quicktime']) on conflict(id) do nothing;
create policy storage_post_media_select on storage.objects for select using(bucket_id='post-media' and public.can_access_post((storage.foldername(name))[1]::uuid));
create policy storage_post_media_insert on storage.objects for insert with check(bucket_id='post-media' and public.can_access_post((storage.foldername(name))[1]::uuid));

create or replace function public.posts_due_for_reminder() returns table(post_id uuid,agency_id uuid,post_title text,contact_email text,approval_token text,reminder_stage integer) language sql security definer set search_path='' as $$
 select p.id,p.agency_id,p.title,c.contact_email,p.approval_token_hash,
 case when p.reminder_count=0 then 1 when p.reminder_count=1 then 2 else 3 end
 from public.posts p join public.clients c on c.id=p.client_id
 where p.status='sent_for_approval' and p.reminders_enabled and c.contact_email is not null and p.reminder_count<3
 and now()>=p.first_sent_at+(case p.reminder_count when 0 then interval '24 hours' when 1 then interval '72 hours' else interval '5 days' end);
$$;
