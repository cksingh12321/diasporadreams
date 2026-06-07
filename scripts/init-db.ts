import { createClient } from "@libsql/client";
import path from "node:path";
import fs from "node:fs";

function makeClient() {
  const url = process.env.TURSO_DATABASE_URL;
  const token = process.env.TURSO_AUTH_TOKEN;
  if (url && url.startsWith("libsql:")) {
    console.log(`Using Turso: ${url.replace(/\.turso\.io.*/, ".turso.io")}`);
    return createClient({ url, authToken: token });
  }
  const filePath =
    (url && url.startsWith("file:") && url.slice("file:".length)) ||
    process.env.DB_PATH ||
    path.join(process.cwd(), "data", "diasporadream.db");
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  console.log(`Using local file: ${filePath}`);
  return createClient({ url: `file:${filePath}` });
}

const db = makeClient();

const ddl: string[] = [
  `PRAGMA foreign_keys = ON`,

  `CREATE TABLE IF NOT EXISTS authors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    bio TEXT,
    photo_url TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE IF NOT EXISTS articles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    desk TEXT NOT NULL,
    author_id INTEGER REFERENCES authors(id) ON DELETE SET NULL,
    hero_image_url TEXT,
    hero_caption TEXT,
    excerpt TEXT,
    body_md TEXT NOT NULL,
    body_html TEXT,
    gallery_json TEXT,
    is_sponsored INTEGER NOT NULL DEFAULT 0,
    sponsor_name TEXT,
    sponsor_url TEXT,
    is_brief INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'draft',
    is_cover INTEGER NOT NULL DEFAULT 0,
    is_in_conversation INTEGER NOT NULL DEFAULT 0,
    published_at TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE INDEX IF NOT EXISTS idx_articles_desk ON articles(desk)`,
  `CREATE INDEX IF NOT EXISTS idx_articles_status ON articles(status)`,
  `CREATE INDEX IF NOT EXISTS idx_articles_published_at ON articles(published_at)`,
  `CREATE INDEX IF NOT EXISTS idx_articles_author ON articles(author_id)`,

  `CREATE TABLE IF NOT EXISTS hall_of_fame (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    honorific TEXT,
    country TEXT,
    bio TEXT,
    photo_url TEXT,
    inducted_at TEXT DEFAULT CURRENT_TIMESTAMP,
    display_order INTEGER NOT NULL DEFAULT 0,
    category TEXT,
    cohort_year INTEGER,
    is_posthumous INTEGER NOT NULL DEFAULT 0,
    citation TEXT,
    field TEXT,
    birth_year INTEGER,
    death_year INTEGER,
    related_article_slugs TEXT
  )`,

  `CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    name TEXT,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,

  `CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT NOT NULL UNIQUE,
    name TEXT,
    source TEXT,
    subscribed_at TEXT DEFAULT CURRENT_TIMESTAMP,
    confirmed INTEGER NOT NULL DEFAULT 1,
    unsubscribed_at TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS idx_newsletter_email ON newsletter_subscribers(email)`,

  `CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT NOT NULL,
    subject TEXT,
    message TEXT NOT NULL,
    category TEXT,
    source TEXT,
    is_read INTEGER NOT NULL DEFAULT 0,
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`,
  `CREATE INDEX IF NOT EXISTS idx_inquiries_created ON inquiries(created_at DESC)`,
  `CREATE INDEX IF NOT EXISTS idx_inquiries_unread ON inquiries(is_read, created_at DESC)`,

  `CREATE VIRTUAL TABLE IF NOT EXISTS articles_fts USING fts5(
    title, excerpt, body_md,
    content='articles', content_rowid='id',
    tokenize='unicode61'
  )`,

  `CREATE TRIGGER IF NOT EXISTS articles_ai AFTER INSERT ON articles BEGIN
    INSERT INTO articles_fts(rowid, title, excerpt, body_md)
    VALUES (new.id, new.title, COALESCE(new.excerpt,''), new.body_md);
  END`,
  `CREATE TRIGGER IF NOT EXISTS articles_ad AFTER DELETE ON articles BEGIN
    INSERT INTO articles_fts(articles_fts, rowid, title, excerpt, body_md)
    VALUES ('delete', old.id, old.title, COALESCE(old.excerpt,''), old.body_md);
  END`,
  `CREATE TRIGGER IF NOT EXISTS articles_au AFTER UPDATE ON articles BEGIN
    INSERT INTO articles_fts(articles_fts, rowid, title, excerpt, body_md)
    VALUES ('delete', old.id, old.title, COALESCE(old.excerpt,''), old.body_md);
    INSERT INTO articles_fts(rowid, title, excerpt, body_md)
    VALUES (new.id, new.title, COALESCE(new.excerpt,''), new.body_md);
  END`,
];

async function main() {
  for (const stmt of ddl) {
    await db.execute(stmt);
  }

  // Migrations: add columns that older DBs might be missing
  const info = await db.execute(`PRAGMA table_info(articles)`);
  const cols = info.rows.map((r) => String((r as unknown as { name: string }).name));
  if (!cols.includes("gallery_json")) {
    await db.execute(`ALTER TABLE articles ADD COLUMN gallery_json TEXT`);
    console.log("  + added articles.gallery_json");
  }
  if (!cols.includes("is_sponsored")) {
    await db.execute(`ALTER TABLE articles ADD COLUMN is_sponsored INTEGER NOT NULL DEFAULT 0`);
    console.log("  + added articles.is_sponsored");
  }
  if (!cols.includes("sponsor_name")) {
    await db.execute(`ALTER TABLE articles ADD COLUMN sponsor_name TEXT`);
    console.log("  + added articles.sponsor_name");
  }
  if (!cols.includes("sponsor_url")) {
    await db.execute(`ALTER TABLE articles ADD COLUMN sponsor_url TEXT`);
    console.log("  + added articles.sponsor_url");
  }
  if (!cols.includes("is_brief")) {
    await db.execute(`ALTER TABLE articles ADD COLUMN is_brief INTEGER NOT NULL DEFAULT 0`);
    console.log("  + added articles.is_brief");
  }

  console.log("Schema applied.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
