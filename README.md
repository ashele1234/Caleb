# Code With Caleb — Jack3D portfolio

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
| `OPENAI_API_KEY` | optional | Upgrades "Ask Caleb" to an LLM. Without it the assistant answers from a curated, server-side knowledge base built from your own content. |
| `OPENAI_MODEL` | optional | Defaults to `gpt-4o-mini`. |
| `RESEND_API_KEY` | optional | Emails contact submissions to the profile address. Without it submissions are still stored and shown in the dashboard inbox. |
| `CONTACT_FROM_EMAIL` | optional | From address for Resend, as `name@domain.com` or `Name <name@domain.com>`. A custom address needs a domain verified in Resend; if it is missing or malformed the route falls back to `Code With Caleb <onboarding@resend.dev>`, which Resend only delivers to the account owner's own address. |
| `NEXT_PUBLIC_SITE_URL` | optional | Canonical URL used in metadata, sitemap and robots. |
| `DATA_DIR` | optional | Where the content store lives. Defaults to `./.data`. |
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
dependency-free. For a serverless host such as Vercel, point the data layer at a managed database
(Supabase fits the original brief: Postgres, auth, storage and row-level security) — `lib/store.ts`
is the only module that needs to change.

## Accessibility and performance

- Semantic landmarks, a skip link, visible `:focus-visible` rings (Signal Mint), and keyboard-first
  navigation (command palette, escape-to-close, arrow-key selection).
- Reduced-motion support: `prefers-reduced-motion` and an in-app motion toggle both collapse
  animation, pause the WebGL loop and stop the ambient audio.
- WebGL falls back to a static CSS artifact when unavailable; the scene renders on demand when
  scrolled out of view and halves its particle count on reduced-motion devices.
- SEO: metadata and Open Graph per route, `Person` structured data, sitemap and robots.
