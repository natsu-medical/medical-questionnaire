-- 問診票テーブル
create table if not exists public.questionnaires (
  id uuid default gen_random_uuid() primary key,
  created_at timestamptz default now() not null,

  -- 基本情報
  last_name text not null,
  first_name text not null,
  last_name_kana text not null,
  first_name_kana text not null,
  date_of_birth date not null,
  gender text not null check (gender in ('male', 'female', 'other', 'prefer_not_to_say')),
  phone text not null,
  email text,
  address text,

  -- 来院理由
  chief_complaint text not null,
  symptom_duration text,

  -- 既往歴・アレルギー
  has_medical_history boolean not null default false,
  medical_history text,
  has_allergies boolean not null default false,
  allergies text,

  -- 服薬情報
  is_taking_medication boolean not null default false,
  medications text,

  -- 生活習慣
  smoking text not null check (smoking in ('never', 'former', 'current')),
  alcohol text not null check (alcohol in ('none', 'occasional', 'moderate', 'heavy')),

  -- 緊急連絡先
  emergency_contact_name text,
  emergency_contact_phone text,
  emergency_contact_relation text
);

-- Row Level Security を有効化
alter table public.questionnaires enable row level security;

-- 誰でも INSERT できる（問診票提出）
create policy "Anyone can submit questionnaire"
  on public.questionnaires
  for insert
  to anon, authenticated
  with check (true);

-- 認証済みユーザー（スタッフ）のみ SELECT できる
create policy "Authenticated users can view questionnaires"
  on public.questionnaires
  for select
  to authenticated
  using (true);
