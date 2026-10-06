import { createClient, type Client, type InValue } from "@libsql/client";
import path from "node:path";
import fs from "node:fs";

export { parseGallery, type GalleryItem } from "./gallery";

// --- Client ---------------------------------------------------------------

declare global {
  // eslint-disable-next-line no-var
  var __dd_libsql: Client | undefined;
}

function buildClient(): Client {
  const url = process.env.TURSO_DATABASE_URL;
  const token = process.env.TURSO_AUTH_TOKEN;

  if (url && url.startsWith("libsql:")) {
    return createClient({ url, authToken: token });
  }

  // Local / dev: embedded file. Default path keeps backwards compat with the
  // original SQLite database file used by the project before migration.
  const filePath =
    (url && url.startsWith("file:") && url.slice("file:".length)) ||
    process.env.DB_PATH ||
    path.join(process.cwd(), "data", "diasporadream.db");
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  return createClient({ url: `file:${filePath}` });
}

export const db: Client = global.__dd_libsql ?? buildClient();
if (process.env.NODE_ENV !== "production") global.__dd_libsql = db;

// --- Helpers --------------------------------------------------------------

async function one<T>(sql: string, args: InValue[] = []): Promise<T | undefined> {
  const rs = await db.execute({ sql, args });
  const row = rs.rows[0];
  if (!row) return undefined;
  return { ...(row as unknown as T) };
}

async function many<T>(sql: string, args: InValue[] = []): Promise<T[]> {
  const rs = await db.execute({ sql, args });
  return rs.rows.map((r) => ({ ...(r as unknown as T) }));
}

export async function run(sql: string, args: InValue[] = []) {
  return db.execute({ sql, args });
}

// --- Types ----------------------------------------------------------------

export type Article = {
  id: number;
  title: string;
  slug: string;
  desk: string;
  author_id: number | null;
  hero_image_url: string | null;
  hero_caption: string | null;
  excerpt: string | null;
  body_md: string;
  body_html: string | null;
  gallery_json: string | null;
  regions: string | null;
  countries: string | null;
  is_sponsored: number;
  sponsor_name: string | null;
  sponsor_url: string | null;
  is_brief: number;
  status: "draft" | "published";
  is_cover: number;
  is_in_conversation: number;
  interviewer: string | null;
  published_at: string | null;
  cover_at: string | null;
  created_at: string;
  updated_at: string;
};

export type ArticleWithAuthor = Article & {
  author_name: string | null;
  author_slug: string | null;
};

export type Author = {
  id: number;
  name: string;
  slug: string;
  bio: string | null;
  photo_url: string | null;
  created_at: string;
};

export type HallOfFame = {
  id: number;
  name: string;
  slug: string;
  honorific: string | null;
  country: string | null;
  bio: string | null;
  photo_url: string | null;
  inducted_at: string;
  display_order: number;
  category: string | null;
  cohort_year: number | null;
  is_posthumous: number;
  citation: string | null;
  field: string | null;
  birth_year: number | null;
  death_year: number | null;
  related_article_slugs: string | null;
};

export type AdminUser = {
  id: number;
  email: string;
  password_hash: string;
  name: string | null;
  created_at: string;
};

export type NewsletterSubscriber = {
  id: number;
  email: string;
  name: string | null;
  source: string | null;
  subscribed_at: string;
  confirmed: number;
  unsubscribed_at: string | null;
};

export type Inquiry = {
  id: number;
  name: string | null;
  email: string;
  subject: string | null;
  message: string;
  category: string | null;
  source: string | null;
  is_read: number;
  created_at: string;
};

const ARTICLE_JOIN = `
  SELECT a.*, au.name AS author_name, au.slug AS author_slug
  FROM articles a
  LEFT JOIN authors au ON au.id = a.author_id
`;

// --- Article queries -------------------------------------------------------

export function getCoverStory() {
  return one<ArticleWithAuthor>(
    `${ARTICLE_JOIN} WHERE a.status = 'published' AND a.is_sponsored = 0 AND a.is_cover = 1 ORDER BY a.published_at DESC LIMIT 1`
  );
}

/**
 * Former cover stories — pieces that were once featured as the cover but no
 * longer are. Surfaces them in a "Recent Cover Stories" rail so a cover doesn't
 * vanish when it's replaced. Ordered by when they were featured (cover_at), not
 * publish date — covers are hand-picked highlights, often not the newest pieces.
 */
export function getRecentCovers(limit = 3) {
  return many<ArticleWithAuthor>(
    `${ARTICLE_JOIN} WHERE a.status = 'published' AND a.is_cover = 0 AND a.cover_at IS NOT NULL ORDER BY a.cover_at DESC LIMIT ?`,
    [limit]
  );
}

export function getInConversation(limit = 3) {
  return many<ArticleWithAuthor>(
    `${ARTICLE_JOIN} WHERE a.status = 'published' AND a.is_sponsored = 0 AND a.is_in_conversation = 1 ORDER BY a.published_at DESC LIMIT ?`,
    [limit]
  );
}

export function getLatestArticles(limit = 12, excludeIds: number[] = []) {
  const placeholders = excludeIds.length ? `AND a.id NOT IN (${excludeIds.map(() => "?").join(",")})` : "";
  return many<ArticleWithAuthor>(
    `${ARTICLE_JOIN} WHERE a.status = 'published' AND a.is_sponsored = 0 ${placeholders} ORDER BY a.published_at DESC LIMIT ?`,
    [...excludeIds, limit]
  );
}

/** Sponsored articles for the "From our partners" rail. Always include `sponsor_name` & `sponsor_url`. */
export function getSponsoredArticles(limit = 3) {
  return many<ArticleWithAuthor>(
    `${ARTICLE_JOIN} WHERE a.status = 'published' AND a.is_sponsored = 1 ORDER BY a.published_at DESC LIMIT ?`,
    [limit]
  );
}

/** Full archive of every sponsored article — for /sponsored page. */
export function getAllSponsoredArticles() {
  return many<ArticleWithAuthor>(
    `${ARTICLE_JOIN} WHERE a.status = 'published' AND a.is_sponsored = 1 ORDER BY a.published_at DESC`
  );
}

/** Full archive of every In Conversation article — for /in-conversation page. */
export function getAllInConversationArticles() {
  return many<ArticleWithAuthor>(
    `${ARTICLE_JOIN} WHERE a.status = 'published' AND a.is_in_conversation = 1 ORDER BY a.published_at DESC`
  );
}

/**
 * Batch-fetch hero images for a set of article slugs. Used by the series
 * surfaces (homepage Series modules, series detail page) to show thumbnails
 * alongside each part without one round-trip per part.
 * Returns slug → hero_image_url (or null). Slugs not found are omitted.
 */
export async function getHeroImagesBySlugs(
  slugs: string[]
): Promise<Record<string, string | null>> {
  if (slugs.length === 0) return {};
  const placeholders = slugs.map(() => "?").join(",");
  const rows = await many<{ slug: string; hero_image_url: string | null }>(
    `SELECT slug, hero_image_url FROM articles WHERE slug IN (${placeholders})`,
    slugs
  );
  const map: Record<string, string | null> = {};
  for (const row of rows) {
    map[row.slug] = row.hero_image_url;
  }
  return map;
}

export function getArticlesByDesk(desk: string, limit = 20) {
  return many<ArticleWithAuthor>(
    `${ARTICLE_JOIN} WHERE a.status = 'published' AND a.desk = ? ORDER BY a.published_at DESC LIMIT ?`,
    [desk, limit]
  );
}

/**
 * Articles tagged with a given region. `regions` is a JSON array of slugs, so we
 * match the quoted slug as a substring — safe because region slugs are a fixed
 * set and none is a substring of another (e.g. `"gulf"` never matches inside
 * `"asia-pacific"`). The slug is validated by the caller against REGION_SLUGS.
 */
export function getArticlesByRegion(region: string, limit = 40) {
  return many<ArticleWithAuthor>(
    `${ARTICLE_JOIN} WHERE a.status = 'published' AND a.regions LIKE ? ORDER BY a.published_at DESC LIMIT ?`,
    [`%"${region}"%`, limit]
  );
}

/** Count of published articles per region slug — for the homepage region strip. */
export async function getRegionCounts(): Promise<Record<string, number>> {
  const rows = await many<{ regions: string | null }>(
    `SELECT regions FROM articles WHERE status = 'published' AND regions IS NOT NULL`
  );
  const counts: Record<string, number> = {};
  for (const { regions } of rows) {
    try {
      const arr = JSON.parse(regions || "[]");
      if (Array.isArray(arr)) for (const s of arr) if (typeof s === "string") counts[s] = (counts[s] || 0) + 1;
    } catch {
      /* skip malformed */
    }
  }
  return counts;
}

/**
 * Articles tagged with a given country. `countries` is a JSON array of slugs;
 * we match the quoted slug as a substring, exactly like getArticlesByRegion.
 * Country slugs are a fixed set and none is a substring of another. The caller
 * validates the slug against COUNTRY_SLUGS.
 */
export function getArticlesByCountry(country: string, limit = 40) {
  return many<ArticleWithAuthor>(
    `${ARTICLE_JOIN} WHERE a.status = 'published' AND a.countries LIKE ? ORDER BY a.published_at DESC LIMIT ?`,
    [`%"${country}"%`, limit]
  );
}

/** Count of published articles per country slug — for gating clickable tags. */
export async function getCountryCounts(): Promise<Record<string, number>> {
  const rows = await many<{ countries: string | null }>(
    `SELECT countries FROM articles WHERE status = 'published' AND countries IS NOT NULL`
  );
  const counts: Record<string, number> = {};
  for (const { countries } of rows) {
    try {
      const arr = JSON.parse(countries || "[]");
      if (Array.isArray(arr)) for (const s of arr) if (typeof s === "string") counts[s] = (counts[s] || 0) + 1;
    } catch {
      /* skip malformed */
    }
  }
  return counts;
}

/**
 * Latest published article per desk — for the "From the desks" homepage
 * module. Uses a window function to pick the most recent piece per desk
 * in a single query. Excludes sponsored and brief pieces, which don't
 * represent the desk's editorial voice.
 */
export function getLatestArticlePerDesk() {
  return many<ArticleWithAuthor>(
    `${ARTICLE_JOIN}
     WHERE a.id IN (
       SELECT id FROM (
         SELECT id, ROW_NUMBER() OVER (PARTITION BY desk ORDER BY published_at DESC, id DESC) AS rn
         FROM articles
         WHERE status = 'published' AND is_sponsored = 0 AND is_brief = 0
       ) WHERE rn = 1
     )
     ORDER BY a.published_at DESC`
  );
}

/** Fetch published articles by an explicit slug list (for curated topic pages). */
export function getArticlesBySlugs(slugs: string[]) {
  if (slugs.length === 0) return Promise.resolve([] as ArticleWithAuthor[]);
  const placeholders = slugs.map(() => "?").join(",");
  return many<ArticleWithAuthor>(
    `${ARTICLE_JOIN} WHERE a.status = 'published' AND a.slug IN (${placeholders})`,
    slugs
  );
}

/** Fetch hall-of-fame inductees by an explicit slug list (for curated pages). */
export function getHallOfFameBySlugs(slugs: string[]) {
  if (slugs.length === 0) return Promise.resolve([] as HallOfFame[]);
  const placeholders = slugs.map(() => "?").join(",");
  return many<HallOfFame>(
    `SELECT * FROM hall_of_fame WHERE slug IN (${placeholders})`,
    slugs
  );
}

export function getArticleBySlug(slug: string) {
  return one<ArticleWithAuthor>(
    `${ARTICLE_JOIN} WHERE a.slug = ? AND a.status = 'published'`,
    [slug]
  );
}

// Same lookup but ignoring status — used only to let a signed-in admin preview
// an unpublished draft at its real article URL. Never call this for public,
// unauthenticated rendering.
export function getArticleBySlugAnyStatus(slug: string) {
  return one<ArticleWithAuthor>(`${ARTICLE_JOIN} WHERE a.slug = ?`, [slug]);
}

export function getRelatedArticles(article: ArticleWithAuthor, limit = 4) {
  return many<ArticleWithAuthor>(
    `${ARTICLE_JOIN} WHERE a.status = 'published' AND a.is_sponsored = 0 AND a.id != ? AND a.desk = ? ORDER BY a.published_at DESC LIMIT ?`,
    [article.id, article.desk, limit]
  );
}

export function getAllPublishedSlugs() {
  return many<{ slug: string; updated_at: string; desk: string }>(
    `SELECT slug, updated_at, desk FROM articles WHERE status = 'published'`
  );
}

// --- Author queries --------------------------------------------------------

export function getAllAuthors() {
  return many<Author>(`SELECT * FROM authors ORDER BY name ASC`);
}

export function getAuthorBySlug(slug: string) {
  return one<Author>(`SELECT * FROM authors WHERE slug = ?`, [slug]);
}

export function getAuthor(id: number) {
  return one<Author>(`SELECT * FROM authors WHERE id = ?`, [id]);
}

export function getArticlesByAuthor(authorId: number, limit = 50) {
  return many<ArticleWithAuthor>(
    `${ARTICLE_JOIN} WHERE a.status = 'published' AND a.author_id = ? ORDER BY a.published_at DESC LIMIT ?`,
    [authorId, limit]
  );
}

// --- Hall of Fame queries --------------------------------------------------

export function getAllHallOfFame() {
  return many<HallOfFame>(`SELECT * FROM hall_of_fame ORDER BY display_order ASC, name ASC`);
}

/** Working Hall of Fame inductees — excludes the static Founders' Roll. */
export function getWorkingHallOfFame() {
  return many<HallOfFame>(
    `SELECT * FROM hall_of_fame
     WHERE category IS NULL OR category != 'founders-roll'
     ORDER BY cohort_year DESC, display_order ASC, name ASC`
  );
}

/** Founders' Roll only — the static archive of universally-known names. */
export function getFoundersRoll() {
  return many<HallOfFame>(
    `SELECT * FROM hall_of_fame
     WHERE category = 'founders-roll'
     ORDER BY display_order ASC, name ASC`
  );
}

/** All inductees in a given cohort year — for the Class of X feature. */
export function getHallOfFameClass(year: number) {
  return many<HallOfFame>(
    `SELECT * FROM hall_of_fame
     WHERE cohort_year = ?
     ORDER BY display_order ASC, name ASC`,
    [year]
  );
}

/**
 * Slice for the homepage horizontal rail — shows the working Hall of Fame
 * (annual cohorts of under-recognised inductees), not the Founders' Roll.
 * The Founders' Roll is a separate archival product surfaced from the
 * /hall-of-fame index page, not from the homepage rail.
 */
export function getHallOfFameSlice(limit = 6) {
  return many<HallOfFame>(
    `SELECT * FROM hall_of_fame
     WHERE category IS NULL OR category != 'founders-roll'
     ORDER BY cohort_year DESC, display_order ASC, name ASC
     LIMIT ?`,
    [limit]
  );
}

export function getHallOfFameBySlug(slug: string) {
  return one<HallOfFame>(`SELECT * FROM hall_of_fame WHERE slug = ?`, [slug]);
}

export function getHallOfFame(id: number) {
  return one<HallOfFame>(`SELECT * FROM hall_of_fame WHERE id = ?`, [id]);
}

// --- Admin queries ---------------------------------------------------------

export function getAllArticlesAdmin() {
  return many<ArticleWithAuthor>(`${ARTICLE_JOIN} ORDER BY a.updated_at DESC`);
}

export function getArticleAdmin(id: number) {
  return one<Article>(`SELECT * FROM articles WHERE id = ?`, [id]);
}

export function getUserByEmail(email: string) {
  return one<AdminUser>(`SELECT * FROM users WHERE email = ?`, [email]);
}

// --- Newsletter ------------------------------------------------------------

export function getAllSubscribers() {
  return many<NewsletterSubscriber>(
    `SELECT * FROM newsletter_subscribers WHERE unsubscribed_at IS NULL ORDER BY subscribed_at DESC`
  );
}

export async function getSubscriberCount(): Promise<number> {
  const row = await one<{ c: number }>(
    `SELECT COUNT(*) AS c FROM newsletter_subscribers WHERE unsubscribed_at IS NULL`
  );
  return row?.c ?? 0;
}

export function getSubscriberByEmail(email: string) {
  return one<NewsletterSubscriber>(`SELECT * FROM newsletter_subscribers WHERE email = ?`, [email]);
}

export function insertSubscriber(email: string, name: string | null, source: string | null) {
  return run(
    `INSERT INTO newsletter_subscribers (email, name, source) VALUES (?,?,?)
     ON CONFLICT(email) DO UPDATE SET
       name = COALESCE(excluded.name, newsletter_subscribers.name),
       source = COALESCE(newsletter_subscribers.source, excluded.source),
       unsubscribed_at = NULL`,
    [email, name, source]
  );
}

export function deleteSubscriber(id: number) {
  return run(`DELETE FROM newsletter_subscribers WHERE id = ?`, [id]);
}

// --- Inquiries (contact form) ----------------------------------------------

export function getAllInquiries() {
  return many<Inquiry>(`SELECT * FROM inquiries ORDER BY created_at DESC`);
}

export async function getInquiryCounts() {
  const [unread, total] = await Promise.all([
    one<{ c: number }>(`SELECT COUNT(*) AS c FROM inquiries WHERE is_read = 0`),
    one<{ c: number }>(`SELECT COUNT(*) AS c FROM inquiries`),
  ]);
  return { unread: unread?.c ?? 0, total: total?.c ?? 0 };
}

export function insertInquiry(
  name: string | null,
  email: string,
  subject: string | null,
  message: string,
  category: string | null,
  source: string | null
) {
  return run(
    `INSERT INTO inquiries (name, email, subject, message, category, source) VALUES (?,?,?,?,?,?)`,
    [name, email, subject, message, category, source]
  );
}

export function markInquiryRead(id: number, read: boolean) {
  return run(`UPDATE inquiries SET is_read = ? WHERE id = ?`, [read ? 1 : 0, id]);
}

export function deleteInquiry(id: number) {
  return run(`DELETE FROM inquiries WHERE id = ?`, [id]);
}

// --- Search ----------------------------------------------------------------

export type SearchHit = {
  id: number;
  slug: string;
  title: string;
  desk: string;
  published_at: string | null;
  snippet: string;
};

export async function searchArticles(query: string, limit = 30): Promise<SearchHit[]> {
  if (!query.trim()) return [];
  const cleaned = query
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((t) => `${t}*`)
    .join(" ");
  if (!cleaned) return [];
  return many<SearchHit>(
    `SELECT a.id, a.slug, a.title, a.desk, a.published_at,
            snippet(articles_fts, -1, '<mark>', '</mark>', '…', 18) AS snippet
     FROM articles_fts
     JOIN articles a ON a.id = articles_fts.rowid
     WHERE articles_fts MATCH ?
       AND a.status = 'published'
     ORDER BY rank
     LIMIT ?`,
    [cleaned, limit]
  );
}

// --- Admin counts (used on dashboard) -------------------------------------

export async function getDashboardCounts() {
  const [articles, published, authors, hof, subs, inq, unread] = await Promise.all([
    one<{ c: number }>(`SELECT COUNT(*) AS c FROM articles`),
    one<{ c: number }>(`SELECT COUNT(*) AS c FROM articles WHERE status='published'`),
    one<{ c: number }>(`SELECT COUNT(*) AS c FROM authors`),
    one<{ c: number }>(`SELECT COUNT(*) AS c FROM hall_of_fame`),
    one<{ c: number }>(`SELECT COUNT(*) AS c FROM newsletter_subscribers WHERE unsubscribed_at IS NULL`),
    one<{ c: number }>(`SELECT COUNT(*) AS c FROM inquiries`),
    one<{ c: number }>(`SELECT COUNT(*) AS c FROM inquiries WHERE is_read = 0`),
  ]);
  return {
    articleCount: articles?.c ?? 0,
    publishedCount: published?.c ?? 0,
    authorCount: authors?.c ?? 0,
    hofCount: hof?.c ?? 0,
    subCount: subs?.c ?? 0,
    inquiryCount: inq?.c ?? 0,
    unreadInquiryCount: unread?.c ?? 0,
  };
}
