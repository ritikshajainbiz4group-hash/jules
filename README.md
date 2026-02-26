# Supabase Task Manager

A simple mini project demonstrating integration with Supabase for a Task Manager application built with React and TypeScript.

## Features

- Fetch tasks from Supabase in real-time.
- Add new tasks.
- Toggle task completion status.
- Delete tasks.

## Setup Instructions

### 1. Supabase Project Setup

1. Create a new project at [Supabase](https://supabase.com/).
2. Go to the **SQL Editor** in your Supabase dashboard.
3. Run the following SQL to create the `tasks` table:

```sql
create table tasks (
  id bigint generated always as identity primary key,
  title text not null,
  is_completed boolean default false,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Set up Row Level Security (RLS)
-- For this demo, we'll allow all operations (not recommended for production)
alter table tasks enable row level security;

create policy "Allow all operations for now"
on tasks for all
using (true)
with check (true);
```

### 2. Environment Variables

Create a `.env` file in the root directory of this project and add your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

You can find these in your Supabase project settings under **API**.

### 3. Install and Run

```bash
# Install dependencies
npm install

# Run the project in development mode
npm run dev
```

## Technologies Used

- React
- TypeScript
- Vite
- Supabase (@supabase/supabase-js)
