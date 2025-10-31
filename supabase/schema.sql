-- Schema SQL pour la base de données CoParent
-- À exécuter dans Supabase SQL Editor

-- Activer les extensions nécessaires
create extension if not exists "uuid-ossp";

-- Table des utilisateurs (profils parents)
create table public.users (
  id uuid references auth.users on delete cascade primary key,
  email text unique not null,
  full_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table des enfants
create table public.children (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  birth_date date,
  color text not null default '#8b5cf6',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table des relations familiales (lien parent-enfant)
create table public.family_relationships (
  id uuid default uuid_generate_v4() primary key,
  parent_id uuid references public.users(id) on delete cascade not null,
  child_id uuid references public.children(id) on delete cascade not null,
  role text not null default 'parent',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(parent_id, child_id)
);

-- Table des invitations coparent
create table public.invitations (
  id uuid default uuid_generate_v4() primary key,
  inviter_id uuid references public.users(id) on delete cascade not null,
  invitee_email text not null,
  child_id uuid references public.children(id) on delete cascade not null,
  status text not null default 'pending' check (status in ('pending', 'accepted', 'declined')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Table des événements
create table public.events (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  description text,
  start_date timestamp with time zone not null,
  end_date timestamp with time zone not null,
  location text,
  child_id uuid references public.children(id) on delete cascade not null,
  created_by uuid references public.users(id) on delete cascade not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Index pour améliorer les performances
create index events_child_id_idx on public.events(child_id);
create index events_start_date_idx on public.events(start_date);
create index family_relationships_parent_id_idx on public.family_relationships(parent_id);
create index family_relationships_child_id_idx on public.family_relationships(child_id);
create index invitations_invitee_email_idx on public.invitations(invitee_email);

-- Row Level Security (RLS) Policies

-- Activer RLS sur toutes les tables
alter table public.users enable row level security;
alter table public.children enable row level security;
alter table public.family_relationships enable row level security;
alter table public.invitations enable row level security;
alter table public.events enable row level security;

-- Policies pour users
create policy "Users can view their own profile"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can update their own profile"
  on public.users for update
  using (auth.uid() = id);

create policy "Users can insert their own profile"
  on public.users for insert
  with check (auth.uid() = id);

-- Policies pour children
create policy "Parents can view their children"
  on public.children for select
  using (
    exists (
      select 1 from public.family_relationships
      where family_relationships.child_id = children.id
      and family_relationships.parent_id = auth.uid()
    )
  );

create policy "Parents can insert children"
  on public.children for insert
  with check (true);

create policy "Parents can update their children"
  on public.children for update
  using (
    exists (
      select 1 from public.family_relationships
      where family_relationships.child_id = children.id
      and family_relationships.parent_id = auth.uid()
    )
  );

create policy "Parents can delete their children"
  on public.children for delete
  using (
    exists (
      select 1 from public.family_relationships
      where family_relationships.child_id = children.id
      and family_relationships.parent_id = auth.uid()
    )
  );

-- Policies pour family_relationships
create policy "Parents can view their relationships"
  on public.family_relationships for select
  using (parent_id = auth.uid());

create policy "Parents can create relationships"
  on public.family_relationships for insert
  with check (parent_id = auth.uid());

create policy "Parents can delete their relationships"
  on public.family_relationships for delete
  using (parent_id = auth.uid());

-- Policies pour invitations
create policy "Users can view invitations they sent"
  on public.invitations for select
  using (inviter_id = auth.uid());

create policy "Users can view invitations sent to them"
  on public.invitations for select
  using (
    invitee_email = (select email from public.users where id = auth.uid())
  );

create policy "Users can create invitations"
  on public.invitations for insert
  with check (inviter_id = auth.uid());

create policy "Users can update invitations sent to them"
  on public.invitations for update
  using (
    invitee_email = (select email from public.users where id = auth.uid())
  );

-- Policies pour events
create policy "Parents can view events for their children"
  on public.events for select
  using (
    exists (
      select 1 from public.family_relationships
      where family_relationships.child_id = events.child_id
      and family_relationships.parent_id = auth.uid()
    )
  );

create policy "Parents can create events for their children"
  on public.events for insert
  with check (
    exists (
      select 1 from public.family_relationships
      where family_relationships.child_id = events.child_id
      and family_relationships.parent_id = auth.uid()
    )
  );

create policy "Parents can update events for their children"
  on public.events for update
  using (
    exists (
      select 1 from public.family_relationships
      where family_relationships.child_id = events.child_id
      and family_relationships.parent_id = auth.uid()
    )
  );

create policy "Parents can delete events for their children"
  on public.events for delete
  using (
    exists (
      select 1 from public.family_relationships
      where family_relationships.child_id = events.child_id
      and family_relationships.parent_id = auth.uid()
    )
  );

-- Fonction pour créer automatiquement le profil utilisateur lors de l'inscription
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, full_name)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger pour créer le profil automatiquement
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Fonction pour mettre à jour automatiquement updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

-- Triggers pour updated_at
create trigger handle_users_updated_at before update on public.users
  for each row execute procedure public.handle_updated_at();

create trigger handle_children_updated_at before update on public.children
  for each row execute procedure public.handle_updated_at();

create trigger handle_invitations_updated_at before update on public.invitations
  for each row execute procedure public.handle_updated_at();

create trigger handle_events_updated_at before update on public.events
  for each row execute procedure public.handle_updated_at();

