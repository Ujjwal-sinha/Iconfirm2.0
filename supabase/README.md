# Supabase / PostgreSQL Setup

## Step-by-step

### 1. Create a Supabase project
1. Go to [supabase.com](https://supabase.com) → New Project
2. Choose a region close to your users (e.g. `ap-south-1` for India)
3. Copy the **Project URL** and **service_role** key

### 2. Set environment variables
Copy `.env.example` → `.env` and fill in:

```env
DATABASE_URL="postgresql://postgres.[ref]:[password]@aws-0-ap-south-1.pooler.supabase.com:6543/postgres?pgbouncer=true"
AUTH_SECRET="run: openssl rand -base64 32"
```

> Use the **Connection Pooling** URL (port 6543) for the app,  
> and the **Direct Connection** URL (port 5432) for migrations.

### 3. Run the migration

**Option A — Supabase CLI (recommended)**
```bash
# Install CLI once
npm install -g supabase

# Link to your project (get ref from supabase.com/dashboard)
supabase link --project-ref YOUR_PROJECT_REF

# Push migration
supabase db push
```

**Option B — Direct psql**
```bash
# Replace with your direct connection string (port 5432, NOT pooler)
psql "postgresql://postgres:[password]@db.[ref].supabase.co:5432/postgres" \
     -f supabase/migrations/20270101000000_init_iconfirm.sql
```

**Option C — Supabase SQL Editor**
1. Open your project → SQL Editor
2. Paste the contents of `supabase/migrations/20270101000000_init_iconfirm.sql`
3. Click Run

### 4. Seed the admin account (optional)

Before running seed.sql, generate a real bcrypt hash:
```bash
node -e "const b=require('bcryptjs'); b.hash('YourStrongPassword', 12).then(console.log)"
```

Replace the placeholder hash in `supabase/seed.sql`, then:
```bash
psql "$DATABASE_URL" -f supabase/seed.sql
```

### 5. Start the app
```bash
npm run dev
# → http://localhost:3000/portal/signup
```

---

## Migration files

| File | Description |
|------|-------------|
| `migrations/20270101000000_init_iconfirm.sql` | Full schema: all tables, indexes, RLS, trigger |
| `seed.sql` | PaperCounter seed + optional admin user |

---

## Schema overview

```
User (1) ──── (1) Participant ──── (N) Paper
                                      │
                              ┌───────┼───────┐
                           Review  Revision  Registration
```

| Table | Purpose |
|-------|---------|
| `User` | Account (email + hashed password) |
| `Participant` | Conference ID (`ICONFIRM-2027-XXXXXX`) — one per User |
| `PaperCounter` | Atomic counter for sequential Paper IDs |
| `Paper` | Abstract submission (`PAPER-2027-00001`) |
| `Review` | Reviewer's report on a paper |
| `Revision` | Revised manuscript upload URL |
| `Registration` | Registration + payment record |

---

## Important notes

- All `id` columns are `TEXT` (Prisma 8 stores UUID v7 as text)
- `updatedAt` is auto-set by the `set_updated_at()` trigger
- `PaperCounter` has a single row (id = 1) — the app does `ON CONFLICT DO UPDATE SET value = value + 1 RETURNING value`
- RLS is **enabled** on all tables. The Next.js app uses the **service_role** key which bypasses RLS. Never expose the service_role key to the browser.
