# Interview Question Tracker

A modern **Angular 21** portfolio application for tracking interview preparation questions. Questions are stored in **Supabase** (PostgreSQL). Built with Standalone Components, Angular Signals, Lazy Loading, and Tailwind CSS.

## Features

- **Dashboard** — stats and progress overview
- **Topics** — per-subject completion percentages
- **Questions** — searchable, filterable list (read from Supabase)
- **Question Details** — view full info and update **status** (saved to Supabase)
- No add/edit UI — manage questions in Supabase Table Editor or SQL

## Supabase Setup

### 1. Create a Supabase project

Go to [supabase.com](https://supabase.com) and create a new project.

### 2. Run the database schema

In Supabase Dashboard → **SQL Editor**, paste and run the contents of:

```
supabase/schema.sql
```

This creates the `questions` table, RLS policies, and sample seed data.

### 3. Configure environment

Edit `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  supabaseUrl: 'https://YOUR_PROJECT.supabase.co',
  supabaseAnonKey: 'YOUR_ANON_KEY',
};
```

Find your URL and anon key under **Project Settings → API**.

### 4. Manage questions

Add or edit questions in **Supabase → Table Editor → questions**, or via SQL `INSERT`/`UPDATE` statements.

## Getting Started

```bash
npm install
npm start
```

Open [http://localhost:4200](http://localhost:4200).

## Build

```bash
npm run build
```

## Tech Stack

| Concept | Implementation |
|---------|----------------|
| Supabase | PostgreSQL database + REST API |
| Angular Signals | Reactive state in `QuestionService` |
| Lazy Routes | Dashboard, Topics, Questions, Details |
| Standalone Components | No NgModules |
| Tailwind CSS v4 | Responsive dashboard UI |

## Project Structure

```
src/app/
├── core/           # Models, Supabase & question services
├── shared/         # Reusable UI, pipes, layout
├── features/       # Lazy-loaded pages
supabase/
└── schema.sql      # Database table + seed data
```
