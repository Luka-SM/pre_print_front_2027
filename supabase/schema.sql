create table if not exists public.quiz_results (
    id uuid primary key default gen_random_uuid(),
    name text not null check (char_length(btrim(name)) between 1 and 60),
    area text not null,
    questions integer not null,
    correct_answers integer not null,
    time text not null,
    created_at timestamptz not null default now(),
    constraint quiz_results_area_question_count check (
        (area in ('Back-End', 'Front-End') and questions = 7)
        or (area in ('UX/UI', 'Infraestrutura', 'Comunicação', 'Business') and questions = 5)
    ),
    constraint quiz_results_correct_answers_range check (
        correct_answers between 0 and questions
    ),
    constraint quiz_results_time_format check (
        time ~ '^[0-9]+:[0-5][0-9]$'
    )
);

alter table public.quiz_results enable row level security;

grant select, insert on public.quiz_results to anon, authenticated;

drop policy if exists "Anyone can read quiz results" on public.quiz_results;
create policy "Anyone can read quiz results"
    on public.quiz_results for select
    to anon, authenticated
    using (true);

drop policy if exists "Anyone can submit quiz results" on public.quiz_results;
create policy "Anyone can submit quiz results"
    on public.quiz_results for insert
    to anon, authenticated
    with check (true);

do $$
begin
    if not exists (
        select 1
        from pg_publication_tables
        where pubname = 'supabase_realtime'
          and schemaname = 'public'
          and tablename = 'quiz_results'
    ) then
        alter publication supabase_realtime add table public.quiz_results;
    end if;
end
$$;
