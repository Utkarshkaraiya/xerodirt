-- Run in Supabase SQL Editor. Create the private Storage bucket separately as noted below.
create extension if not exists pgcrypto;

create table if not exists public.partner_applications (
  id uuid primary key default gen_random_uuid(),
  application_number text unique not null,
  full_name text not null,
  phone text not null,
  email text,
  date_of_birth date,
  gender text,
  emergency_contact text,
  address text not null,
  city text not null,
  state text not null,
  pincode text not null,
  applicant_type text not null check (applicant_type in ('field', 'office')),
  position text not null,
  experience text,
  languages text[] default '{}',
  availability text,
  expected_salary numeric,
  aadhaar_file_path text,
  pan_file_path text,
  photo_file_path text,
  identity_consent boolean not null default false,
  privacy_consent boolean not null default false,
  consent_timestamp timestamptz,
  privacy_notice_version text,
  status text not null default 'pending' check (status in ('pending','under_review','shortlisted','documents_required','approved','rejected','hired')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists partner_applications_created_at_idx on public.partner_applications (created_at desc);
create index if not exists partner_applications_status_idx on public.partner_applications (status);
create index if not exists partner_applications_city_idx on public.partner_applications (city);

alter table public.partner_applications enable row level security;
-- Do not add anon/authenticated table policies. Server-only service-role requests are used by the API.

-- In Supabase Storage, create a bucket named partner-documents with:
-- Public bucket: OFF
-- File size limit: 5 MB
-- Allowed MIME types: application/pdf, image/jpeg, image/png
-- Do not add public read policies. Server APIs use the service role for upload and 60-second signed URLs.

-- For each HR user, assign this custom app_metadata claim using a trusted admin process:
-- { "role": "admin" }
-- The login API checks user.app_metadata.role === "admin". Never let users edit this claim themselves.

-- If you previously ran an earlier draft of this schema, these additions keep it compatible.
alter table public.partner_applications add column if not exists date_of_birth date;
alter table public.partner_applications add column if not exists gender text;
alter table public.partner_applications add column if not exists emergency_contact text;
alter table public.partner_applications add column if not exists privacy_notice_version text;
