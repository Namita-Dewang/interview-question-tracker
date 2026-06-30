-- Run this in the Supabase SQL Editor (Dashboard → SQL → New query)

create table if not exists public.questions (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  topic text not null,
  difficulty text not null check (difficulty in ('Easy', 'Medium', 'Hard')),
  category text not null check (category in ('Theory', 'Coding', 'MCQ')),
  status text not null default 'Not Started' check (status in ('Not Started', 'In Progress', 'Completed')),
  notes text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists questions_topic_idx on public.questions (topic);
create index if not exists questions_status_idx on public.questions (status);

alter table public.questions enable row level security;

create policy "Allow public read access"
  on public.questions for select
  using (true);

create policy "Allow public status updates"
  on public.questions for update
  using (true)
  with check (true);

-- Sample seed data (optional — manage questions via Supabase Table Editor or SQL)
insert into public.questions (title, description, topic, difficulty, category, status, notes) values
  ('What are Angular Standalone Components?', 'Explain standalone components, how they differ from NgModule-based components, and when to use them.', 'Angular', 'Medium', 'Theory', 'Completed', 'Standalone components reduce boilerplate and improve tree-shaking.'),
  ('Explain JavaScript Event Loop', 'Describe how the call stack, microtask queue, and macrotask queue work together.', 'JavaScript', 'Hard', 'Theory', 'In Progress', 'Review microtasks vs macrotasks with setTimeout and Promise examples.'),
  ('TypeScript Utility Types', 'What are Partial, Pick, Omit, and Record utility types? Provide practical examples.', 'TypeScript', 'Medium', 'MCQ', 'Not Started', ''),
  ('Two Sum Problem', 'Given an array of integers and a target, return indices of the two numbers that add up to the target.', 'DSA', 'Easy', 'Coding', 'Completed', 'Use a hash map for O(n) time complexity.'),
  ('SQL JOIN Types', 'Explain INNER JOIN, LEFT JOIN, RIGHT JOIN, and FULL OUTER JOIN with example use cases.', 'SQL', 'Easy', 'Theory', 'In Progress', 'Draw Venn diagrams while revising.'),
  ('CSS Flexbox vs Grid', 'When should you use Flexbox versus CSS Grid? Compare layout capabilities and common patterns.', 'CSS', 'Easy', 'Theory', 'Not Started', ''),
  ('React Hooks Lifecycle', 'Compare class component lifecycle methods with useEffect patterns in functional React components.', 'React', 'Medium', 'Theory', 'Not Started', ''),
  ('Java Collections Framework', 'Describe List, Set, and Map interfaces. When would you choose ArrayList over LinkedList?', 'Java', 'Medium', 'MCQ', 'Completed', 'ArrayList for random access, LinkedList for frequent insertions.'),
  ('Semantic HTML Elements', 'What are semantic HTML5 elements and why are they important for accessibility and SEO?', 'HTML', 'Easy', 'Theory', 'Completed', 'Use header, nav, main, article, section, footer appropriately.'),
  ('Angular Signals State Management', 'How do Angular signals work with computed() and effect()? Compare with RxJS-based state.', 'Angular', 'Hard', 'Coding', 'In Progress', 'Practice converting BehaviorSubject stores to signal stores.');
