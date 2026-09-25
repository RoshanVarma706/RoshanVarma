# Roshan's Data Dashboard

A premium dark-mode data analyst portfolio built as a futuristic analytics dashboard — glassmorphic bento grid, deep navy theme, neon accents, and a searchable project catalog with per-project detail pages, charts, and a recruiter dashboard.

**Stack:** React 19 · TypeScript · Vite · Tailwind v4 · shadcn/ui · Convex (backend + auth) · Framer Motion · Resend (contact-form email)

---

## Quick start (local)

### 1. Prerequisites
- [Node.js](https://nodejs.org) 20+ (or [Bun](https://bun.sh))
- A [Convex](https://convex.dev) account (free tier works)
- A [Resend](https://resend.com) API key (for contact-form email)

### 2. Install
```bash
bun install        # or: npm install
```

### 3. Set up Convex
```bash
bunx convex dev    # or: npx convex dev
```
The first run prompts you to log in and create/link a project. It writes
`VITE_CONVEX_URL` into `.env.local` automatically and pushes your functions.

Keep this command running while developing — it syncs backend changes live.
In a second terminal:

### 4. Run the app
```bash
bun run dev        # or: npm run dev
```
Open http://localhost:5173

---

## Environment variables

Create `.env.local` in the project root (already gitignored):

```
VITE_CONVEX_URL=https://<your-deployment>.convex.cloud
```

`bunx convex dev` writes this for you. No other client-side variables are
required. (Convex server-side variables like `CONVEX_SITE_URL` are set in the
Convex dashboard, not in files.)

The app shows a clear "Setup incomplete" screen if `VITE_CONVEX_URL` is
missing — no blank-page debugging.

> **Note on `src/convex/_generated/`:** these Convex-generated files are
> **committed** to the repo so that clean clones (GitHub → Vercel) can
> typecheck and build without an authenticated `convex dev` run. After you
> add or change Convex functions, run `bunx convex dev --once` locally and
> commit the regenerated files before pushing.

---

## Contact-form email notifications

Contact-form submissions are stored in Convex **and** emailed to
`roshanvarma706@gmail.com` via [Resend](https://resend.com).

**How it flows:** the store mutation resolves in ~200ms, the client
fire-and-forgets the email action, and Resend typically accepts the message
in 1–2s. The recruiter's success toast is instant — the UI never waits on
the mail provider. Rate limit: max 5 notification emails per sender email
per day (extra messages are still stored, just not emailed).

Enable/set the email key on your **Convex deployment**:

```bash
bunx convex env set RESEND_API_KEY re_...   # from resend.com/api-keys
```

Without the key, messages are still saved and visible in your signed-in
dashboard — they just don't email. Until you verify your own domain, mail
arrives from Resend's `onboarding@resend.dev` test sender, which can only
deliver **to your own account's email** — sign up at resend.com with
`roshanvarma706@gmail.com`. A `reply_to` header routes replies straight to
the recruiter's inbox.

---

## Deploying to Vercel

The app is a static SPA + Convex backend. Two parts:

### Part 1 — Production Convex backend
```bash
bunx convex deploy          # or: npx convex deploy
```
Note the production deployment URL it prints (or find it in the Convex
dashboard under Settings → URL).

> Auth note: email sign-in uses Freebuff's OTP sender. On your own Convex
> deployment, either swap `sendVerificationRequest` in
> `src/convex/auth/emailOtp.ts` to your own email provider (e.g. Resend),
> or use the "Continue as guest" anonymous sign-in, which needs no email.

### Part 2 — Push to GitHub
Freebuff manages version control for this project, so export it first:
1. In Freebuff, open your project → **Settings / Version control** and connect
   it to a new GitHub repository (or download the project and push it yourself).
2. Verify `.env.local` is **not** committed — it's gitignored; secrets stay local.

### Part 3 — Vercel frontend
1. In Vercel: **Add New → Project → import the repo.**
   Framework preset auto-detects **Vite**. Build command `bun run build`
   (or `npm run build`), output directory `dist`.
2. Add the environment variable:
   | Name | Value |
   |---|---|
   | `VITE_CONVEX_URL` | your production Convex URL from Part 1 |
3. Deploy.

### Part 4 — Allow your domain in Convex
In the Convex dashboard → your production deployment → **Settings →
Environment variables**, ensure `CONVEX_SITE_URL` is set to your Vercel URL
(e.g. `https://your-app.vercel.app`). Sign-in validates tokens against this
origin — without it, auth loops back to the sign-in page.

---

## Troubleshooting deploys

**Blank page (only the dark background, no content) on Vercel**

`VITE_CONVEX_URL` is not set for that deployment. `VITE_*` variables are
baked in at **build time**, so adding the variable requires a rebuild:
1. Vercel → your project → **Settings → Environment Variables** → add
   `VITE_CONVEX_URL` with your production Convex URL (all environments).
2. **Deployments → ⋯ → Redeploy** on the latest deployment (a plain
   redeploy re-reads env vars only because it re-runs the build — make sure
   "Use existing Build Cache" is unchecked).

The app renders a visible "Setup incomplete" screen instead of a blank page
when this variable is missing, so the cause is obvious in the browser.

**404 / SPA rewrite issues on deep links**

`vercel.json` rewrites all routes to `index.html`. If deep links like
`/work/some-id` 404, confirm the file is present in the deployed repo.

---

## Project structure

```
index.html                        Browser tab title & meta
src/
  main.tsx                        Router + providers (auth, Convex, toaster)
  index.css                       Theme: navy palette, glass cards, bento grid
  data/
    portfolio.ts                  ★ ALL content: bio, skills, experience,
                                    projects (+ charts, dates, GitHub links),
                                    certifications, education, case studies
  pages/
    Landing.tsx                   Homepage (hero, bento sections, case studies)
    Work.tsx                      Catalog — search, filters, latest-first sort
    WorkDetail.tsx                Per-item detail page + comments + GitHub link
    Dashboard.tsx                 Signed-in dashboard (messages, shortlist)
    Auth.tsx                      Email-OTP / guest sign-in
    NotFound.tsx                  404
  components/
    ProjectChart.tsx              SVG charts (trend, scatter, bars, grouped…)
    SiteHeader.tsx                Top navigation
    ContactCard.tsx               "Let's talk data" message form
    ParticleField.tsx             Background particle network canvas
    RequireAuth.tsx               Protected-route wrapper
  hooks/
    use-auth.ts                   Current user state
    use-shortlist.ts              Recruiter shortlist (localStorage)
  convex/
    schema.ts                     Tables: users, messages, comments
    portfolio.ts                  Queries/mutations for messages & comments
    emails.ts                     Contact-notification email action (Resend)
    emailHelpers.ts               Rate-limit helper query
    auth.ts / auth.config.ts      Auth providers (email OTP + anonymous)
    http.ts                       Auth HTTP routes
    _generated/                   Convex codegen (api, server) — committed
```

**★ Editing your content:** nearly everything you'd want to change — text,
links, dates, chart values, adding a project — lives in
`src/data/portfolio.ts`. Edit it and the whole site updates.

---

## Scripts

| Command | Purpose |
|---|---|
| `bun run dev` | Vite dev server with HMR |
| `bun run build` | Typecheck + production build to `dist/` |
| `bun run preview` | Serve the production build locally |
| `bun run lint` | ESLint |
| `bunx convex dev` | Push Convex functions + regenerate types (watch mode) |
| `bunx convex deploy` | Push functions to the production deployment |
