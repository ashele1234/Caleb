# Code With Caleb — 3D portfolio

An immersive 3D developer portfolio for **Ashele Caleb Olusegun**: a React Three Fiber hero, a
content-managed project showcase, a blog, a contact inbox, an "Ask Caleb" assistant and a private
admin dashboard.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4, React Three Fiber / Three.js,
Framer Motion, GSAP and Lucide.

## Routes

| Route | What it is |
| --- | --- |
| `/` | Hero (WebGL neural core), featured work, capabilities, services, journey preview, testimonials, CTA |
| `/about` | Story, philosophy, what I do, approach, values |
| `/skills` | Interactive skill orbit + grouped stack (no invented proficiency scores) |
| `/projects`, `/projects/[slug]` | Filterable showcase and per-project case studies |
| `/journey` | Scroll-driven timeline |
| `/blog`, `/blog/[slug]` | Insights with search, tags and article pages |
| `/contact` | Validated contact form, direct links, availability |
| `/cv` | Print/download-ready CV |
| `/admin` | Password-protected dashboard (projects, insights, testimonials, messages, profile, skills) |

`Ctrl/⌘ + K` opens the command palette from anywhere; the same palette answers questions as
**Ask Caleb**.

## Running locally

```bash
npm install
npm run dev          # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run typecheck`.

### With Docker (used by the Base44 sandbox)

```bash
docker compose -f docker-compose.base44.yml up -d --build
```

The compose file runs the cloned source in `node:22-bookworm` with a bind mount and `next dev`,
so edits hot-reload. `node_modules` and `.data` live in named volumes.

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `ADMIN_PASSWORD` | for `/admin` | Password for the dashboard. Never sent to the browser. |
| `ADMIN_SESSION_SECRET` | recommended | HMAC secret for the session cookie (falls back to `ADMIN_PASSWORD`). |
| `RESEND_API_KEY` | optional | Emails contact submissions to the profile address. Without it submissions are still stored and shown in the dashboard inbox. |
| `CONTACT_FROM_EMAIL` | optional | From address for Resend. |
| `NEXT_PUBLIC_SITE_URL` | optional | Canonical URL used in metadata, sitemap and robots. |
| `DATA_DIR` | optional | Where the content store lives. Defaults to `./.data`, and to `/tmp/jack3d-data` on Vercel (see deployment). |
| `BASE44_PREVIEW_MODE` | sandbox only | Set to `1` by the platform. Enables the Next.js `allowedDevOrigins` entry for the preview proxy; unset in production, so the allowlist stays empty. |

Secrets are read from the environment (in the sandbox they arrive at `/run/base44/app.env`).
Nothing privileged is bundled into client code: the assistant and the admin mutations both run in
server route handlers.

## Content and data

All editable content lives in a JSON store (`DATA_DIR/db.json`), seeded from `lib/content.ts` on
first run. `lib/store.ts` reads it with an in-process cache and writes atomically (temp file +
rename). Uploaded images go to `DATA_DIR/uploads` and are served by `/api/media/[name]`.

Authentication is a signed, `httpOnly` session cookie verified on the server; every mutating
endpoint calls `isAdmin()` before touching data.

### Production note

The JSON store is perfect for a single-node deployment (or the sandbox) and keeps the project
dependency-free. Vercel's filesystem is read-only apart from `/tmp`, so `lib/store.ts` automatically
writes there when `VERCEL` is set, and falls back to serving from memory if a write fails. `/tmp` is
per-instance and does not survive a cold start: content edits made in `/admin` and contact messages
are not durable on Vercel. For durable data, point `lib/store.ts` at a managed database (Supabase
fits the original brief: Postgres, auth, storage and row-level security) — it is the only module
that needs to change.

## Deploying to Vercel

1. Import the repository, keep the default framework preset (Next.js). Build: `npm run build`,
   output: managed by Next.js. No `vercel.json` is required — there are no rewrites, and every route
   is a real App Router route, so deep links and refreshes resolve on their own.
2. Set these environment variables in **Project → Settings → Environment Variables**:
   - `ADMIN_PASSWORD` — the dashboard password. Without it `/admin` stays closed.
   - `ADMIN_SESSION_SECRET` — a long random string that signs the session cookie.
   - `NEXT_PUBLIC_SITE_URL` — your canonical URL, e.g. `https://caleb.dev`.
   - `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` — optional, to email contact submissions.
3. Deploy, then verify `/`, `/about`, `/skills`, `/projects`, `/journey`, `/contact` and `/admin`
   directly by URL. The first request to each route seeds the store.
4. `sharp` is installed for image optimisation; Vercel uses it automatically.

## Motion

Animation runs on [Motion](https://motion.dev) (`motion/react`). Shared variants live in
`components/motion/variants.ts`, and `components/motion/MotionProvider.tsx` wraps the app in
`<MotionConfig reducedMotion="user">`, so a visitor whose operating system asks for reduced motion
gets opacity fades only — no transforms, no floating portrait, no page movement. Scroll reveals
(`components/ui/Reveal.tsx`) fire once per element, page transitions animate opacity only, and the
skill bars fill a single time when they enter the viewport.

## Accessibility and performance

- Semantic landmarks, a skip link, visible `:focus-visible` rings, and labelled controls on every
  form field with `aria-invalid` / `aria-describedby` wiring for errors.
- Reduced-motion support through Motion's `reducedMotion="user"` setting.
- Images go through `next/image` (sized, lazy by default, priority only for the hero portrait), and
  Kanit loads five weights instead of seven.
- SEO: metadata and Open Graph per route, `Person` structured data, sitemap and robots.
