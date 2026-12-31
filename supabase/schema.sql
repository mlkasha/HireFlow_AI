create extension if not exists pgcrypto;

create table if not exists public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  industry text,
  hr_email text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.jobs (
  id uuid primary key default gen_random_uuid(),
  company_id uuid not null,
  title text not null,
  description text,
  skills text[] not null default '{}',
  min_exp integer not null default 0 check (min_exp >= 0),
  min_score integer not null default 75 check (min_score between 0 and 100),
  status text not null default 'open' check (status in ('open', 'closed')),
  created_at timestamptz not null default now(),
  constraint jobs_company_id_fkey foreign key (company_id) references public.companies(id) on delete cascade
);

create table if not exists public.candidates (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null,
  name text not null,
  email text not null,
  cv_url text not null,
  cv_text text,
  status text not null default 'uploaded' check (status in ('uploaded', 'screening', 'evaluated', 'shortlisted', 'rejected')),
  created_at timestamptz not null default now(),
  constraint candidates_job_id_fkey foreign key (job_id) references public.jobs(id) on delete cascade
);

create table if not exists public.evaluations (
  id uuid primary key default gen_random_uuid(),
  candidate_id uuid not null unique,
  score integer not null check (score between 0 and 100),
  reason text not null,
  matched text[] not null default '{}',
  gaps text[] not null default '{}',
  questions text[] not null default '{}',
  recommended boolean not null default false,
  created_at timestamptz not null default now(),
  constraint evaluations_candidate_id_fkey foreign key (candidate_id) references public.candidates(id) on delete cascade
);

create table if not exists public.interview_schedules (
  id uuid primary key default gen_random_uuid(),
  candidate_id uuid not null,
  slot timestamptz,
  subject text,
  draft text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  event_id text,
  event_url text,
  meet_url text,
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  constraint interview_schedules_candidate_id_fkey foreign key (candidate_id) references public.candidates(id) on delete cascade
);

create index if not exists idx_jobs_company_id on public.jobs (company_id);
create index if not exists idx_candidates_job_id on public.candidates (job_id);
create index if not exists idx_evaluations_candidate_id on public.evaluations (candidate_id);
create index if not exists idx_interview_schedules_candidate_id on public.interview_schedules (candidate_id);
