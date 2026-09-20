# Diaspora Dreams

An editorial publication website for the Indian diaspora. *Building Bridges Across Nations.*

Next.js 15 + Auth.js + libSQL (Turso) + Vercel Blob. Server-rendered, fast, fully responsive, SEO-ready.

## What's in the box

**Public**
- Homepage — Trending now strip · Cover Story · Hall of Fame horizontal rail · In Conversation · Latest · The Monthly newsletter
- 8 desks (News, Politics, Business, Visas & Law, Interviews, Culture, Travel, Study Abroad) — each with a color-coded pill badge
- Article pages — byline, hero photo, drop-cap body, "More from this story" gallery, related articles
- Author pages, Hall of Fame index + detail pages
- Search with snippet highlighting (FTS5, `<mark>` around matches)
- `/sitemap.xml`, `/robots.txt`
- JSON-LD structured data on every page (`Organization`, `WebSite`, `NewsArticle`, `Person`, `BreadcrumbList`)
- OpenGraph + Twitter card metadata

**Admin** (`/admin`)
- Editor login (Auth.js credentials, bcrypt-hashed)
- Article CRUD — markdown body, hero photo, photo gallery, draft/published, cover-story flag, In Conversation flag
- **Crop & adjust** dialog on every upload (5 aspect presets · zoom · drag)
- Inline body photos + dedicated **Photo gallery** field
- Author management
- Hall of Fame inductee management
- Newsletter subscribers table + **CSV export**

## Stack

- **Next.js 15** App Router, React 19, server components, server actions
- **libSQL** via [`@libsql/client`](https://www.npmjs.com/package/@libsql/client) — embedded file in dev, [Turso](https://turso.tech) in production. SQL/FTS5/triggers identical.
- **Auth.js v5** credentials provider, JWT sessions
- **Vercel Blob** for image uploads in production (local disk in dev)
- **Tailwind CSS** + Playfair Display + Inter
- **marked** + **DOMPurify** for safe markdown rendering
- **react-easy-crop** for client-side image cropping
- **Zod** for server-action validation

## Local development

```bash
git clone https://github.com/cksingh12321/diasporadreams.git
cd diasporadreams
npm install
cp .env.example .env.local
# Edit .env.local — at minimum, leave TURSO_DATABASE_URL blank to use local file mode
npm run setup     # init schema + seed editor + 9 placeholder articles + demo photos
npm run dev
```

Open <http://localhost:3000>.

Admin: <http://localhost:3000/admin/login> · `editor@diasporadream.com` / `changeme123`

## Deployment — Vercel + Turso + Blob

### 1. Create the Turso database

```bash
turso db create diasporadreams
turso db show diasporadreams --url            # → libsql://...turso.io
turso db tokens create diasporadreams         # → eyJhbGc...
```

### 2. Apply schema to Turso

```bash
TURSO_DATABASE_URL="libsql://...turso.io" \
TURSO_AUTH_TOKEN="eyJhbGc..." \
npm run db:init

TURSO_DATABASE_URL="libsql://...turso.io" \
TURSO_AUTH_TOKEN="eyJhbGc..." \
ADMIN_EMAIL=you@example.com \
ADMIN_PASSWORD=$(openssl rand -hex 16) \
npm run db:seed                                # creates editor user + placeholder content
```

### 3. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
gh repo create diasporadreams --public --source=. --remote=origin --push
```

### 4. Deploy to Vercel

```bash
vercel link                                     # connect repo to a new Vercel project
vercel env add AUTH_SECRET production           # paste output of: openssl rand -base64 32
vercel env add AUTH_TRUST_HOST production       # value: true
vercel env add NEXTAUTH_URL production          # value: https://your-domain.vercel.app
vercel env add SITE_URL production              # value: same as above
vercel env add SITE_NAME production             # value: Diaspora Dreams
vercel env add TURSO_DATABASE_URL production    # value: libsql://...turso.io
vercel env add TURSO_AUTH_TOKEN production      # value: eyJhbGc...
vercel env add ADMIN_EMAIL production           # value: you@example.com (informational)
vercel env add ADMIN_PASSWORD production        # value: (informational)
vercel deploy --prod
```

### 5. Connect Vercel Blob (for image uploads)

In the Vercel dashboard → Storage → Create → Blob → name it `diasporadreams-images` → connect to the project. This auto-injects `BLOB_READ_WRITE_TOKEN`. Redeploy if needed.

If `BLOB_READ_WRITE_TOKEN` isn't set, uploads fall back to writing the local `public/uploads/` folder — fine for dev, won't survive on Vercel.

## Project structure

```
src/
  app/
    (public)/
      page.tsx                       homepage
      layout.tsx                     public chrome (header + footer + JSON-LD)
      desk/[slug]/                   desk index
      article/[slug]/                article detail with gallery
      author/[slug]/                 author page
      hall-of-fame/                  HoF index + detail
      search/                        FTS5 search
    admin/
      layout.tsx                     admin chrome (editor toolbar)
      page.tsx                       dashboard with counts
      login/                         credentials sign-in
      articles/                      list · new · edit
      authors/                       list · new · edit
      hall-of-fame/                  list · new · edit
      subscribers/                   list + CSV export
      actions.ts                     server actions (CRUD + auth)
    api/
      auth/[...nextauth]/route.ts    Auth.js handler
      upload/route.ts                Vercel Blob in prod, local in dev
    sitemap.ts                       /sitemap.xml
    robots.ts                        /robots.txt
    layout.tsx                       root html shell
    globals.css                      tailwind + typography + transitions
  components/                        shared + admin form components
  lib/
    db.ts                            libSQL client + typed queries
    auth.ts / auth.config.ts         Auth.js (split for Edge middleware)
    desks.ts                         desk taxonomy + per-desk colors
    markdown.ts                      marked + DOMPurify
    jsonld.ts                        structured data builders
    site.ts                          SITE_URL, SITE_TAGLINE, etc.
    slug.ts / gallery.ts             pure utility (safe in client)
    newsletter-actions.ts            subscribe + admin remove
  middleware.ts                      gates /admin/* via Auth.js (Edge)
scripts/
  init-db.ts                         schema + FTS5 + triggers + migrations
  seed.ts                            editor user + placeholder content
  demo-images.ts                     deterministic Picsum demo photos
```

## Data model

- `articles` — title, slug, desk, author_id, hero_image_url, hero_caption, excerpt, body_md, body_html, **gallery_json** (JSON array of `{url, caption}`), status, is_cover, is_in_conversation, published_at
- `authors` — name, slug, bio, photo_url
- `hall_of_fame` — name, slug, honorific, country, bio, photo_url, display_order
- `users` — email, password_hash (bcrypt), name
- `newsletter_subscribers` — email (unique), name, source, subscribed_at, unsubscribed_at
- `articles_fts` — FTS5 virtual table, kept in sync by triggers

## Sponsored articles (paid posts)

Full articles paid for by a sponsor — like NYT's *Paid Post*, Atlantic *Re:Think*, Guardian Labs.
Written in markdown like any other article but explicitly disclosed and segregated from editorial feeds.

**How to publish one** (in `/admin/articles/new` or edit):

1. Write the article as usual (title, hero, body, gallery).
2. Tick **This is a paid post** in the *Sponsored content* fieldset.
3. Fill in **Sponsor name** (e.g. *Acme Visa Services*) and **Sponsor URL**.
4. Save & publish.

**Where sponsored articles appear:**

- **"From our partners" rail** on the homepage — only renders when at least one sponsored article exists; sits below Hall of Fame, above In Conversation
- **Desk pages** alongside editorial content (with clear "Paid Post" badge)
- **Search results** (labelled)
- **Article detail** with full "Paid post by X" disclosure at top + ethics statement at bottom

**Where they don't appear:**

- Cover Story (editorial flagship only)
- In Conversation rail (editorial interviews only)
- Latest feed (editorial only)
- Related articles (editorial only)

**SEO compliance:**

- `<a rel="sponsored noopener">` on every outbound link to the sponsor (per Google's [paid-link guidance](https://developers.google.com/search/blog/2019/09/evolving-nofollow-new-ways-to-identify))
- JSON-LD `@type: Article` (not `NewsArticle`) with `sponsor` field
- Excluded from Google News (`NewsArticle` schema reserved for editorial)

## Advertising

Reserved IAB-standard ad space, dignified and clearly labelled. No autoplay, no pop-ups.

| Slot | Size (IAB) | Location | Component |
|---|---|---|---|
| MPU | 300×250 | After the 2nd paragraph of every article body | Article page |
| End-of-article leaderboard | 728×90 | Below article body, above the gallery | Article page |
| Native card | responsive | Inside the homepage **Latest** grid, after 4 organic stories — "Sponsored" disclosure label | `<NativeAdCard />` |
| Billboard | 970×250 | Above the footer, every page | `<AdSlot size="billboard" />` in `(public)/layout.tsx` |

### Plugging in real ads

Every slot accepts `children` — pass your network's snippet and the dev placeholder disappears:

```tsx
// Google AdSense example
<AdSlot size="mpu">
  <ins
    className="adsbygoogle"
    style={{ display: "block" }}
    data-ad-client="ca-pub-XXXXXXXXXXXXXXXX"
    data-ad-slot="1234567890"
    data-ad-format="auto"
    data-full-width-responsive="true"
  />
</AdSlot>
```

Add the AdSense loader script once in `src/app/layout.tsx` (or use `next/script`).

To hide every slot site-wide (e.g. for premium subscribers):

```bash
NEXT_PUBLIC_ADS_ENABLED=false
```

### A note on what advertises

This is an editorial publication for the Indian diaspora. Keep ads relevant
to the audience and the editorial tone: immigration-law firms, remittance,
travel to India, university programmes, cultural goods, financial services
for cross-border families. Avoid clickbait and tabloid ad formats.

## Editorial flow

1. `/admin/authors/new` → create yourself as a byline
2. `/admin/articles/new` → write in Markdown, **Upload & crop** a hero photo, set `desk` + `status: published`
3. Tick **Cover story** to feature it above the fold, **In Conversation** for the interview rail
4. Use **+ Insert photo** in the body editor (inline images) or the **Photo gallery** below (end-of-article strip)
5. `/admin/hall-of-fame/new` → add inductees (use `display_order` to control sorting)
6. `/admin/subscribers` → see who signed up to The Monthly, export CSV

## Deploys

Production deploys from a **`git push` to `main`** (Vercel auto-builds and rebuilds
the SSG/ISR pages from Turso). This is the primary, always-working path.

- Public article/region/country pages are **ISR-cached**; a direct-to-Turso edit
  surfaces on the next revalidate window **or** on the next build. To push a
  content-only change (e.g. a re-date, a cover flip) live immediately when there
  are no file changes to commit, use an **empty commit**: `git commit --allow-empty`.
- The `vercel` CLI (`vercel deploy --prod`) also works, **but only once logged in** —
  if it errors with *"Could not retrieve Project Settings"*, run `vercel whoami`; a
  *"Not authorized"* means the token expired. Fix with `vercel login` (do **not**
  delete `.vercel/` — the project link there is valid).

## License

Proprietary. All rights reserved.
