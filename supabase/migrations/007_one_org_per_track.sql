-- One organization per track per creating account, enforced by the database so two quick clicks
-- cannot sneak in a second one. Rows that existed before this rule (created on or before 2026-11-17 18:43:11.192926+00) are
-- exempt, so no existing data is touched; every organization created after it is covered.
create unique index if not exists institutions_one_per_track_per_creator
  on public.institutions (created_by, track)
  where created_by is not null and created_at > '2026-11-17 18:43:11.192926+00'::timestamptz;
