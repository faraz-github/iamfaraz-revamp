# Faraz Ahmad — Portfolio Website

Built with **Next.js 14**, **Material UI**, **Supabase**, and **Nodemailer**.

---

## Quick Start

### 1. Install dependencies
```bash
npm install
# Also install peer dep needed for MUI + Next.js SSR:
npm install @emotion/cache
```

### 2. Set up environment variables
```bash
cp .env.local.example .env.local
# Fill in all values — see comments in the file
```

### 3. Set up Supabase
1. Create a project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the entire `database/schema.sql` file
3. Go to **Storage** → create 3 **public** buckets:
   - `project-images`
   - `testimonial-avatars`
   - `skill-icons`
4. Copy your **Project URL**, **Anon Key**, and **Service Role Key** into `.env.local`

### 4. Set up Gmail (for contact form)
1. Enable 2-Step Verification on your Google Account
2. Go to [myaccount.google.com](https://myaccount.google.com) → Security → App Passwords
3. Create an app password for "Mail"
4. Add the 16-character password to `.env.local` as `GMAIL_APP_PASSWORD`

### 5. Generate secrets
```bash
# JWT secret (min 64 chars)
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"

# Seed secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 6. Run development server
```bash
npm run dev
# Open http://localhost:3000
```

### 7. Create admin account (first time only)
1. Visit `http://localhost:3000/setup`
2. Enter your `SEED_SECRET` and choose a username/password
3. You'll be redirected to `/login`

### 8. Log in and add content
- Visit `/login` → enter your credentials
- Add projects, testimonials, skills, and personal info via the dashboard

---

## Project Structure

```
app/
├── (public)/          # Public-facing pages
│   ├── page.tsx       # Homepage
│   ├── projects/      # Projects grid + detail
│   ├── contact/       # Contact form
│   └── privacy|terms|cookies/
├── (admin)/           # Admin panel (JWT-protected)
│   ├── login/
│   └── dashboard/     # All CRUD pages
├── api/               # API routes
└── setup/             # One-time admin setup

components/
├── public/            # Public UI components
├── admin/             # Admin-only components
└── ui/                # Shared primitives

lib/
├── types.ts           # TypeScript interfaces
├── supabase.ts        # Browser Supabase client
├── supabaseServer.ts  # Server Supabase client (service role)
├── jwt.ts             # Auth helpers
├── nodemailer.ts      # Email helpers
├── queries.ts         # DB reads
├── mutations.ts       # DB writes
└── utils.ts           # Utilities

styles/
└── muiTheme.ts        # Full MUI dark theme

database/
└── schema.sql         # Run once in Supabase SQL Editor
```

---

## Deploy to Vercel

1. Push to GitHub
2. Import project in [vercel.com](https://vercel.com)
3. Add all environment variables from `.env.local`
4. Change `NEXT_PUBLIC_SITE_URL` to your production domain
5. Deploy
6. Run `/setup` on production to create admin account
7. Add custom domain in Vercel Dashboard

---

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon/public key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server only) |
| `GMAIL_USER` | Your Gmail address |
| `GMAIL_APP_PASSWORD` | 16-char Gmail app password |
| `ADMIN_EMAIL` | Where contact form emails are sent |
| `JWT_SECRET` | Long random string for signing JWTs |
| `SEED_SECRET` | Secret for the `/setup` endpoint |
| `NEXT_PUBLIC_SITE_URL` | Your site URL (e.g. https://iamfaraz.dev) |

---

## Available Scripts

```bash
npm run dev          # Development server
npm run build        # Production build
npm run start        # Production server
npm run lint         # ESLint
npm run type-check   # TypeScript check (no emit)
```

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **UI:** Material UI v5 (dark theme, orange accent)
- **Database:** Supabase (PostgreSQL)
- **Storage:** Supabase Storage
- **Auth:** JWT in HTTP-only cookies (independent, no Supabase Auth)
- **Email:** Nodemailer + Gmail SMTP
- **Deployment:** Vercel
