import { createClient } from "@libsql/client";
import { put } from "@vercel/blob";
import TurndownService from "turndown";

const SOURCE = "https://diasporadream.com";

// WordPress category slug -> our desk slug
const CATEGORY_TO_DESK = {
  "business-markets": "business",
  "cover-story":      "news",
  "interviews":       "interviews",
  "legal-insights":   "visas-law",
  "lifestyle":        "culture",
  "travel":           "travel",
  "youth":            "study-abroad",
};

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

// ----- Helpers ------------------------------------------------------------

function decodeEntities(s) {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&#8217;/g, "’")
    .replace(/&#8216;/g, "‘")
    .replace(/&#8220;/g, "“")
    .replace(/&#8221;/g, "”")
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/&nbsp;/g, " ")
    .replace(/&hellip;/g, "…");
}

function stripTags(s) {
  return s.replace(/<[^>]+>/g, "");
}

function stripShortcodes(html) {
  // WordPress shortcodes like [caption ...]...[/caption]
  return html
    .replace(/\[\/?[a-zA-Z][a-zA-Z0-9_-]*[^\]]*\]/g, "")
    .replace(/\n{3,}/g, "\n\n");
}

const imageCache = new Map();
const imageStats = { ok: 0, failed: 0, oversize: 0 };

async function migrateImage(srcUrl) {
  if (!srcUrl) return null;
  if (imageCache.has(srcUrl)) return imageCache.get(srcUrl);

  try {
    const res = await fetch(srcUrl);
    if (!res.ok) {
      console.warn(`  ! ${res.status} ${srcUrl}`);
      imageCache.set(srcUrl, srcUrl);
      imageStats.failed++;
      return srcUrl;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.byteLength > 8 * 1024 * 1024) {
      console.warn(`  ! oversize (${buf.byteLength} B) ${srcUrl}`);
      imageCache.set(srcUrl, srcUrl);
      imageStats.oversize++;
      return srcUrl;
    }
    const contentType = res.headers.get("content-type") || "image/jpeg";
    const raw = (srcUrl.split("/").pop() || "img").split("?")[0];
    const safeName = raw.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 60);
    const blobResult = await put(`migrated/${Date.now()}-${safeName}`, buf, {
      access: "public",
      contentType,
    });
    imageCache.set(srcUrl, blobResult.url);
    imageStats.ok++;
    return blobResult.url;
  } catch (e) {
    console.warn(`  ! ${e.message} for ${srcUrl}`);
    imageCache.set(srcUrl, srcUrl);
    imageStats.failed++;
    return srcUrl;
  }
}

async function migrateInlineImages(html) {
  const urls = new Set();
  const re = /<img[^>]+src=["']([^"']+)["'][^>]*>/gi;
  let m;
  while ((m = re.exec(html)) !== null) urls.add(m[1]);
  for (const url of urls) {
    if (!url.startsWith("http")) continue;
    const newUrl = await migrateImage(url);
    if (newUrl !== url) html = html.split(url).join(newUrl);
  }
  return html;
}

async function ensureAuthor(name, slug, bio) {
  const existing = await db.execute({
    sql: "SELECT id FROM authors WHERE slug = ?",
    args: [slug],
  });
  if (existing.rows.length > 0) return Number(existing.rows[0].id);
  const result = await db.execute({
    sql: "INSERT INTO authors (name, slug, bio) VALUES (?,?,?) RETURNING id",
    args: [name, slug, bio],
  });
  return Number(result.rows[0].id);
}

async function fetchAllPosts() {
  const all = [];
  let page = 1;
  while (true) {
    const r = await fetch(`${SOURCE}/wp-json/wp/v2/posts?per_page=100&page=${page}&_embed=1`);
    if (r.status === 400) break;
    if (!r.ok) throw new Error(`posts page ${page}: ${r.status}`);
    const batch = await r.json();
    if (!batch.length) break;
    all.push(...batch);
    if (batch.length < 100) break;
    page++;
  }
  return all;
}

async function fetchCategoriesMap() {
  const r = await fetch(`${SOURCE}/wp-json/wp/v2/categories?per_page=100`);
  const cats = await r.json();
  return new Map(cats.map((c) => [c.id, c.slug]));
}

// ----- Main ---------------------------------------------------------------

async function main() {
  const td = new TurndownService({
    headingStyle: "atx",
    codeBlockStyle: "fenced",
    bulletListMarker: "-",
    emDelimiter: "*",
  });

  // Keep image alt text + drop wrapping <a> on body images (WP often links to itself)
  td.addRule("imageAsBlock", {
    filter: "img",
    replacement: (_content, node) => {
      const alt = node.getAttribute("alt") || "";
      const src = node.getAttribute("src") || "";
      return src ? `\n\n![${alt}](${src})\n\n` : "";
    },
  });

  console.log(`Migrating from ${SOURCE}`);
  console.log("Loading categories…");
  const catMap = await fetchCategoriesMap();

  console.log("Fetching posts…");
  const posts = await fetchAllPosts();
  console.log(`  → ${posts.length} posts`);

  const authorId = await ensureAuthor(
    "Diaspora Dreams Newsroom",
    "diasporadreams-newsroom",
    "The editorial collective at Diaspora Dreams."
  );
  console.log(`Author id: ${authorId}`);

  let imported = 0;
  const coverCandidates = [];

  for (const p of posts) {
    const catId = p.categories?.[0];
    const catSlug = catMap.get(catId) || "";
    if (catSlug === "test") {
      console.log(`  - skip (test category): ${p.slug}`);
      continue;
    }
    const desk = CATEGORY_TO_DESK[catSlug] || "news";

    const title = decodeEntities(p.title.rendered).trim();
    const slug = p.slug;
    const publishedAt = (p.date_gmt ? p.date_gmt + "Z" : p.date);
    const updatedAt = (p.modified_gmt ? p.modified_gmt + "Z" : p.modified);

    const fm = p._embedded?.["wp:featuredmedia"]?.[0];
    const featuredSrc = fm?.source_url || null;
    const featuredCaption = fm?.caption?.rendered
      ? decodeEntities(stripTags(fm.caption.rendered)).trim() || null
      : null;
    const heroUrl = featuredSrc ? await migrateImage(featuredSrc) : null;

    let html = stripShortcodes(p.content.rendered);
    html = await migrateInlineImages(html);
    const bodyMd = td.turndown(html).trim();

    const excerpt = decodeEntities(stripTags(p.excerpt.rendered)).trim().slice(0, 320);

    await db.execute({
      sql: `INSERT INTO articles
              (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
               body_md, status, is_cover, is_in_conversation, published_at, created_at, updated_at)
            VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)
            ON CONFLICT(slug) DO UPDATE SET
              title=excluded.title, desk=excluded.desk, author_id=excluded.author_id,
              hero_image_url=excluded.hero_image_url, hero_caption=excluded.hero_caption,
              excerpt=excluded.excerpt, body_md=excluded.body_md,
              status=excluded.status, updated_at=excluded.updated_at`,
      args: [
        title, slug, desk, authorId, heroUrl, featuredCaption, excerpt,
        bodyMd, "published", 0, 0, publishedAt, publishedAt, updatedAt,
      ],
    });

    imported++;
    if (catSlug === "cover-story") coverCandidates.push({ slug, publishedAt });
    console.log(`  ${String(imported).padStart(2)}/${posts.length}  ${desk.padEnd(13)}  ${slug.slice(0, 70)}`);
  }

  // Promote the most recent former-Cover-Story post to the homepage cover
  if (coverCandidates.length) {
    coverCandidates.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
    const coverSlug = coverCandidates[0].slug;
    await db.execute({ sql: "UPDATE articles SET is_cover = 0", args: [] });
    await db.execute({
      sql: "UPDATE articles SET is_cover = 1 WHERE slug = ?",
      args: [coverSlug],
    });
    console.log(`\nCover set to: ${coverSlug}`);
  }

  console.log(`\nDone.`);
  console.log(`  Articles imported: ${imported}/${posts.length}`);
  console.log(`  Images migrated:   ${imageStats.ok} ok, ${imageStats.failed} failed, ${imageStats.oversize} oversize, ${imageCache.size} unique URLs`);
}

main().catch((e) => {
  console.error("Migration failed:", e);
  process.exit(1);
});
