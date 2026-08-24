# Pentacore Logistics — pentacores.com

Production-ready bilingual (English / Arabic, full RTL) website for Pentacore
Logistics: road-freight marketing site, shipment booking + quote requests,
owner-operator recruitment and application, and an internal admin dashboard
to manage everything that comes in.

Pentacore is an independent Saudi road-freight and logistics company. This
codebase makes no claims of affiliation with any other business.

## Tech stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS v4** — brand tokens (navy / route-blue / signal-red /
  sunrise-gold / route-green) defined in `app/globals.css`, sampled directly
  from the approved logo files
- **Prisma + SQLite** for data (shipment requests, owner-operator
  applications, attachments, FAQs, service areas, vehicle types, contact
  messages) — see [Database](#database) for the Postgres upgrade path
- **Zod** for all form/API validation
- **next/font** — Montserrat (Latin) + Almarai (Arabic), self-hosted at
  build time, no runtime font requests
- Plain **JWT session cookie** (jsonwebtoken + bcryptjs) for the single
  admin account — no third-party auth dependency

## Getting started

```bash
npm install                # also runs `prisma generate` via postinstall
cp .env.example .env       # then fill in real values — see below
npm run db:push            # create the SQLite schema
npm run db:seed            # seed FAQs, service areas, vehicle types, admin user
npm run dev                # http://localhost:3000
```

Admin dashboard: `/admin/login`. The dev seed creates an admin session using
whatever `ADMIN_EMAIL` / `ADMIN_PASSWORD_HASH` you set in `.env` — see
[Admin dashboard](#admin-dashboard) below to generate your own.

## Environment variables

Every environment variable is documented in **`.env.example`**. Copy it to
`.env` and fill in real values before deploying. A few need special care:

- **`ADMIN_PASSWORD_HASH`** — a bcrypt hash. **Escape every `$` as `\$`.**
  Next.js's env loader performs `$VAR`-style expansion when reading `.env`
  files, and a bcrypt hash is full of literal `$` characters (e.g.
  `$2b$10$...`). Left unescaped, the hash is silently mangled and login
  always fails with no obvious error. Generate one with:
  ```bash
  node -e "console.log(require('bcryptjs').hashSync('YOUR_PASSWORD', 10))"
  ```
  then escape it before pasting into `.env`.
- **`NEXT_PUBLIC_PHONE`, `NEXT_PUBLIC_WHATSAPP`, `NEXT_PUBLIC_CR_NUMBER`,
  `NEXT_PUBLIC_VAT_NUMBER`, `NEXT_PUBLIC_TRANSPORT_LICENSE`** — intentionally
  blank. The site was built without these being supplied. Every place they'd
  appear (footer, contact page) renders a "to be added" placeholder instead
  of inventing a value. Fill them in once Pentacore provides them — no code
  changes needed.
- **`SMTP_*`** — if left blank, outbound email is logged to the server
  console instead of sent (`[email:noop] ...`). This means booking, quote,
  operator-application and contact flows all work end-to-end without email
  configured; you just won't receive the actual emails until SMTP is set.

## Database

Ships on SQLite for a zero-config MVP (`prisma/schema.prisma`, `DATABASE_URL`
pointing at a local file). To move to Postgres for production scale:

1. Change `provider = "sqlite"` to `provider = "postgresql"` in
   `prisma/schema.prisma`.
2. Point `DATABASE_URL` at your Postgres instance.
3. Re-run `npx prisma generate && npx prisma db push` (or set up
   `prisma migrate` for versioned migrations).

Status fields (`ShipmentRequest.status`, `OperatorApplication.status`, etc.)
are plain strings rather than native enums — SQLite has no enum type in
Prisma. The canonical allowed values live in `lib/status-labels.ts` and are
enforced at the API layer via Zod, not the database.

## File uploads — hosting requirement

Owner-operator documents and booking attachments are validated (type, size)
and stored on local disk under `UPLOAD_DIR` (default `./data/uploads`),
**outside** `public/`, with randomly generated filenames. They are only ever
served back through the authenticated `/api/admin/documents/[id]` route —
never a direct static URL.

**This means the app needs a persistent-disk Node server** (a VPS, a Docker
container with a volume, Railway/Render/Fly.io with a volume attached, etc.)
— **not** a serverless/edge platform with an ephemeral filesystem (e.g.
Vercel's default serverless functions). If you need serverless hosting,
swap `lib/uploads.ts` for an object-storage backend (S3-compatible) first.
The same applies to the SQLite file itself unless you've moved to a hosted
Postgres per the section above.

## Admin dashboard

`/admin/login` → `/admin`. Single admin account, configured via
`ADMIN_EMAIL` / `ADMIN_PASSWORD_HASH` env vars (see above). Sessions are a
signed JWT in an httpOnly cookie, 8-hour expiry.

What it covers:

- **Shipment Requests** — list, filter by status/kind, search; detail view
  with full submission data, uploaded attachments, status changes (the
  statuses from the spec: New Request → … → Completed/Cancelled), quoted
  price, and internal notes (staff-only, never shown to the customer).
- **Owner-Operator Applications** — same pattern: list/filter/search,
  detail view with personal + vehicle info, document review/download,
  status changes (New Application → … → Active/Rejected), internal notes.
- **Content** — manage FAQs (add/edit/delete, bilingual), service areas
  (add/hide/delete, bilingual), and vehicle-type descriptions (edit,
  bilingual) — all reflected live on the public site.
- **CSV export** — shipment requests and owner-operator applications,
  from their respective list pages.

The `AdminUser` Prisma model exists for a future move to multi-admin,
database-backed accounts; the current build intentionally keeps auth
simple (single account via env vars) since that was sufficient scope for
this build.

## Forms, validation & spam protection

Every public form (booking wizard, quote, owner-operator application,
contact) is validated server-side with Zod (`lib/validation.ts`) regardless
of client-side checks. Anti-spam is a honeypot field + a minimum-elapsed-time
check (`lib/validation.ts#looksLikeSpam`) plus a simple in-memory rate
limiter (`lib/rate-limit.ts`, per-IP, 8 requests / 10 minutes) — sufficient
for a single instance; swap in Redis/Upstash if you scale to multiple
instances behind a load balancer. `TURNSTILE_SITE_KEY` /
`TURNSTILE_SECRET_KEY` are reserved in `.env.example` if you want to add a
real CAPTCHA later.

Every accepted submission gets a unique, human-readable reference number
(`PCL-BK-XXXXXX` / `PCL-QT-XXXXXX` / `PCL-OP-XXXXXX`, `lib/reference.ts`),
a confirmation email to the submitter (or console log if SMTP isn't
configured), and an internal notification to `NOTIFY_EMAIL`. Booking
submissions are explicitly labeled **"Transportation Request"** everywhere
in the UI and copy — they are never presented as a confirmed booking until
staff review and accept them in the admin dashboard.

## Internationalization

`/en/*` and `/ar/*` — see `proxy.ts` (Next.js 16 renamed `middleware.ts` to
`proxy.ts`) for locale detection/redirect (cookie → `Accept-Language` →
default `en`) and `app/(site)/[locale]/layout.tsx` for the `<html lang dir>`
switch. Arabic copy in `lib/i18n/dictionaries/ar.ts` was written directly in
natural business Arabic for a Saudi audience — not machine-translated.

The `(site)` and `(admin)` route groups exist so the bilingual public site
and the English-only admin dashboard can each have their own root
`<html>`/`<body>` layout (Next.js requires route groups for multiple root
layouts — see `app/(site)/[locale]/layout.tsx` vs `app/(admin)/admin/layout.tsx`).

## SEO & structured data

Per-page `generateMetadata` (unique title/description, canonical URL,
`hreflang` alternates), `app/sitemap.ts`, `app/robots.ts` (form pages
disallowed from indexing), and JSON-LD via `components/StructuredData.tsx`:
`LocalBusiness`/`Organization` (site-wide, in the root layout),
`Service` (service pages), `FAQPage` (FAQ + homepage FAQ section),
`BreadcrumbList` (inner pages).

## What's deliberately out of scope for this MVP

Per the brief, these are documented as future work rather than built now —
the data model and API surface were designed so none of them require a
rearchitecture:

- Live GPS shipment tracking (`/track` currently does a real reference +
  email lookup against `ShipmentRequest.status` — genuinely functional, just
  not live GPS position)
- Customer self-service portal / driver-operator portal
- Online payment
- Third-party CRM sync (the schema is already flat and CRM-friendly)
- Multi-admin accounts with roles/permissions

## Deployment (example: a persistent-disk Node host)

```bash
npm install
cp .env.example .env   # fill in real values, mind the $ escaping note above
npm run db:push
npm run db:seed        # first deploy only
npm run build
npm run start           # or run under pm2 / systemd / your process manager
```

Put a reverse proxy (nginx, Caddy) in front for TLS. Point `UPLOAD_DIR` and
`DATABASE_URL` (if still SQLite) at a persistent volume that survives
deploys/restarts.

## Project structure

```
app/
  (site)/[locale]/     public bilingual site — one folder per page
  (admin)/admin/        admin dashboard (login outside the auth guard,
                         (protected)/ holds everything that requires a session)
  api/                  route handlers — bookings, quotes, operators,
                         contact, track, and everything under api/admin/
components/              shared UI (Header, Footer, Logo, forms/, etc.)
lib/                     i18n dictionaries, validation, email, db, auth,
                         uploads, site-config, legal content
prisma/                  schema.prisma + seed.ts
public/brand/            the actual approved Pentacore logo/icon files
```
