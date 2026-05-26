/**
 * One-time migration: pulls all posts from gglasc.com (Global Girmitiya
 * Lineage Archive & Searching Centre — Mahavir Singh Memorial Trust)
 * into the Girmitiya desk. Featured + inline images go to Vercel Blob,
 * HTML body is converted to Markdown.
 */
import { createClient } from "@libsql/client";
import { put } from "@vercel/blob";
import TurndownService from "turndown";

const SOURCE = "https://gglasc.com";
const TARGET_DESK = "girmitiya";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

// ----- Helpers -----------------------------------------------------------

function decodeEntities(s) {
  if (!s) return s;
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(parseInt(n, 10)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&nbsp;/g, " ")
    .replace(/&hellip;/g, "…")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .replace(/&lsquo;/g, "‘")
    .replace(/&rsquo;/g, "’")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function stripTags(s) {
  return s.replace(/<[^>]+>/g, "");
}

function stripShortcodes(html) {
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
    const blobResult = await put(`migrated-gglasc/${Date.now()}-${safeName}`, buf, {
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

// ----- Main --------------------------------------------------------------

async function main() {
  const td = new TurndownService({
    headingStyle: "atx",
    codeBlockStyle: "fenced",
    bulletListMarker: "-",
    emDelimiter: "*",
  });
  td.addRule("imageAsBlock", {
    filter: "img",
    replacement: (_content, node) => {
      const alt = node.getAttribute("alt") || "";
      const src = node.getAttribute("src") || "";
      return src ? `\n\n![${alt}](${src})\n\n` : "";
    },
  });

  console.log(`Migrating from ${SOURCE} → ${TARGET_DESK} desk`);
  const posts = await fetchAllPosts();
  console.log(`  → ${posts.length} posts`);

  const authorId = await ensureAuthor(
    "GGLASC Editorial",
    "gglasc-editorial",
    "Editorial team at the Global Girmitiya Lineage Archive & Searching Centre — an initiative of Mahavir Singh Memorial Trust."
  );
  console.log(`Author id: ${authorId}`);

  let imported = 0;
  for (const p of posts) {
    const title = decodeEntities(p.title.rendered).trim();
    const slug = p.slug;
    const publishedAt = p.date_gmt ? p.date_gmt + "Z" : p.date;
    const updatedAt = p.modified_gmt ? p.modified_gmt + "Z" : p.modified;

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
        title, slug, TARGET_DESK, authorId, heroUrl, featuredCaption, excerpt,
        bodyMd, "published", 0, 0, publishedAt, publishedAt, updatedAt,
      ],
    });

    imported++;
    console.log(`  ${String(imported).padStart(2)}/${posts.length}  ${slug.slice(0, 70)}`);
  }

  console.log(`\nDone.`);
  console.log(`  Articles imported: ${imported}/${posts.length}`);
  console.log(`  Images migrated:   ${imageStats.ok} ok, ${imageStats.failed} failed, ${imageStats.oversize} oversize, ${imageCache.size} unique URLs`);
}

main().catch((e) => {
  console.error("Migration failed:", e);
  process.exit(1);
});
