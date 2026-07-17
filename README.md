# ECE ExamCare Mobile

React Native rewrite of the original `ece_examcare_prototype.html` prototype for Android and iOS.

## Structure

- `App.js` wires the native navigation stack.
- `src/screens/` contains separated screens for login, account creation, dashboard, reports, missing mark submission, and settings.
- `src/components/` contains reusable mobile UI components.
- `src/data/mockData.js` keeps the prototype data in one place.
- `src/styles/theme.js` keeps shared colors, spacing, radius, and shadow tokens.

## Run

Install dependencies, then start Expo:

```bash
npm install
npm start
```

Use the Expo QR code for a device, or run:

```bash
npm run android
npm run ios
```

The iOS command requires macOS with Xcode or a connected iOS build target.

## Supabase Backend Setup

This app connects to Supabase for authentication and missing mark reporting.

### 1. Configure Supabase keys

Update `app.json` with your Supabase values under `expo.extra`:

```json
"extra": {
  "eas": {
    "projectId": "93f6b423-658a-485f-81b6-8fd199d9db62"
  },
  "SUPABASE_URL": "https://xjgxshylewwfksblvukk.supabase.co",
  "SUPABASE_ANON_KEY": "<YOUR_SUPABASE_ANON_KEY>",
  "SUPABASE_DB_URL": "postgresql://postgres:[5ixJ-!M.4g*TKN4]@db.xjgxshylewwfksblvukk.supabase.co:5432/postgres"
}
```

> Replace `<YOUR_SUPABASE_ANON_KEY>` with the actual anon key from your Supabase project.
> If you need direct REST access, use the Supabase REST endpoint and publishable key below.

### Supabase public connection details

- `SUPABASE_URL`: `https://xjgxshylewwfksblvukk.supabase.co`
- `SUPABASE_ANON_KEY`: `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhqZ3hzaHlsZXd3ZmtzYmx2dWtrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQyNTY2NTIsImV4cCI6MjA5OTgzMjY1Mn0.ECkJVdla_mH2BsnFojy6Tjo1IXhbvsZzuc1-ClniU38`
- `SUPABASE_PUBLISHABLE_KEY`: `sb_publishable_fvJc1V7xpr3ogcauTyPB9g_ShyKqt9U`
- `SUPABASE_REST_URL`: `https://xjgxshylewwfksblvukk.supabase.co/rest/v1/`

### 2. Create required tables

In Supabase SQL editor, run the following migration:

```sql
-- students
create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  registration_number text not null unique,
  password text not null,
  role text not null default 'student',
  created_at timestamp with time zone not null default now()
);

-- lecturers
create table if not exists public.lecturers (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  registration_number text not null unique,
  password text not null,
  role text not null default 'lecturer',
  created_at timestamp with time zone not null default now()
);

-- missing_reports
create table if not exists public.missing_reports (
  id uuid primary key default gen_random_uuid(),
  student_name text not null,
  registration_number text not null,
  phone_number text not null,
  academic_reason text not null,
  unit text not null,
  lecturer text not null,
  exam_date date,
  description text not null,
  status text not null default 'Pending Review',
  created_at timestamp with time zone not null default now()
);
```

### 3. Run the app and test

- Start the project:

```bash
npm start
```

- Sign up with:
  - Name
  - Registration number
  - Password

- Sign in with registration number and password.
- Submit a missing mark report with:
  - Phone number
  - Academic reason
  - Unit
  - Lecturer
  - Description

### 4. Notes

- The app uses `@supabase/supabase-js` for backend communication.
- `SUPABASE_DB_URL` is included for completeness but the app uses `SUPABASE_URL` and `SUPABASE_ANON_KEY` for the Supabase client.
- If you want server-side DB access or migrations, use the `SUPABASE_DB_URL` connection string.
