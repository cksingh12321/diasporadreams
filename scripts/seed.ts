import { createClient } from "@libsql/client";
import bcrypt from "bcryptjs";
import path from "node:path";

function makeClient() {
  const url = process.env.TURSO_DATABASE_URL;
  const token = process.env.TURSO_AUTH_TOKEN;
  if (url && url.startsWith("libsql:")) return createClient({ url, authToken: token });
  const filePath =
    (url && url.startsWith("file:") && url.slice("file:".length)) ||
    process.env.DB_PATH ||
    path.join(process.cwd(), "data", "diasporadream.db");
  return createClient({ url: `file:${filePath}` });
}

const db = makeClient();
const adminEmail = (process.env.ADMIN_EMAIL || "editor@diasporadream.com").toLowerCase();
const adminPassword = process.env.ADMIN_PASSWORD || "changeme123";

async function main() {
  const existingUser = await db.execute({
    sql: `SELECT id FROM users WHERE email = ?`,
    args: [adminEmail],
  });
  if (existingUser.rows.length === 0) {
    const hash = bcrypt.hashSync(adminPassword, 10);
    await db.execute({
      sql: `INSERT INTO users (email, password_hash, name) VALUES (?,?,?)`,
      args: [adminEmail, hash, "Editor"],
    });
    console.log(`Created editor user: ${adminEmail} / ${adminPassword}`);
  } else {
    console.log(`Editor user already exists: ${adminEmail}`);
  }

  // Decide whether to insert placeholder content. Skip if any articles exist.
  const countRow = (await db.execute(`SELECT COUNT(*) AS c FROM articles`)).rows[0] as unknown as { c: number };
  if (countRow.c > 0) {
    console.log(`Skipping placeholder content (${countRow.c} articles already in DB).`);
    return;
  }

  const authors = [
    { name: "[PLACEHOLDER AUTHOR 1]", slug: "placeholder-author-1", bio: "[Placeholder bio — replace in /admin]" },
    { name: "[PLACEHOLDER AUTHOR 2]", slug: "placeholder-author-2", bio: "[Placeholder bio — replace in /admin]" },
  ];

  const authorIds: number[] = [];
  for (const a of authors) {
    const result = await db.execute({
      sql: `INSERT INTO authors (name, slug, bio) VALUES (?,?,?)
            ON CONFLICT(slug) DO UPDATE SET name=excluded.name, bio=excluded.bio
            RETURNING id`,
      args: [a.name, a.slug, a.bio],
    });
    authorIds.push(Number((result.rows[0] as unknown as { id: number }).id));
  }

  const articleSeed = [
    {
      title: "[PLACEHOLDER COVER STORY] The shape of a diaspora, in 2026",
      slug: "placeholder-cover-story",
      desk: "news",
      author_id: authorIds[0],
      excerpt: "[Placeholder excerpt — this is where the cover story dek goes. Two or three sentences that pull the reader in. Replace via /admin.]",
      body_md: `# [PLACEHOLDER COVER STORY]\n\nThis is placeholder content. Replace it via the **/admin** dashboard.\n\n## What this section is for\n\nThe cover story sits at the top of the homepage. It is meant for the single most important piece of journalism the desk is publishing this week.`,
      status: "published",
      is_cover: 1,
      is_in_conversation: 0,
    },
    {
      title: "[PLACEHOLDER INTERVIEW] In conversation with —",
      slug: "placeholder-in-conversation-1",
      desk: "interviews",
      author_id: authorIds[1],
      excerpt: "[Placeholder dek for an In Conversation interview. Replace via /admin.]",
      body_md: `# [PLACEHOLDER INTERVIEW]\n\nA long Q&A format works well here. Replace via /admin.`,
      status: "published",
      is_cover: 0,
      is_in_conversation: 1,
    },
    {
      title: "[PLACEHOLDER INTERVIEW] Another conversation",
      slug: "placeholder-in-conversation-2",
      desk: "interviews",
      author_id: authorIds[0],
      excerpt: "[Placeholder dek. Replace via /admin.]",
      body_md: `# [PLACEHOLDER INTERVIEW]\n\nReplace this body via /admin.`,
      status: "published",
      is_cover: 0,
      is_in_conversation: 1,
    },
    {
      title: "[PLACEHOLDER] What the H-1B numbers actually mean",
      slug: "placeholder-visas-h1b",
      desk: "visas-law",
      author_id: authorIds[1],
      excerpt: "[Placeholder dek — visa explainer.]",
      body_md: `# [PLACEHOLDER VISAS EXPLAINER]\n\nReplace via /admin.`,
      status: "published",
      is_cover: 0,
      is_in_conversation: 0,
    },
    {
      title: "[PLACEHOLDER] A founder's letter from —",
      slug: "placeholder-business-founder",
      desk: "business",
      author_id: authorIds[0],
      excerpt: "[Placeholder dek — business profile.]",
      body_md: `# [PLACEHOLDER BUSINESS PROFILE]\n\nReplace via /admin.`,
      status: "published",
      is_cover: 0,
      is_in_conversation: 0,
    },
    {
      title: "[PLACEHOLDER] The film that the diaspora cannot stop talking about",
      slug: "placeholder-culture-film",
      desk: "culture",
      author_id: authorIds[1],
      excerpt: "[Placeholder dek — culture piece.]",
      body_md: `# [PLACEHOLDER CULTURE PIECE]\n\nReplace via /admin.`,
      status: "published",
      is_cover: 0,
      is_in_conversation: 0,
    },
    {
      title: "[PLACEHOLDER] Politics desk — opening dispatch",
      slug: "placeholder-politics-dispatch",
      desk: "politics",
      author_id: authorIds[0],
      excerpt: "[Placeholder dek — politics piece.]",
      body_md: `# [PLACEHOLDER POLITICS]\n\nReplace via /admin.`,
      status: "published",
      is_cover: 0,
      is_in_conversation: 0,
    },
    {
      title: "[PLACEHOLDER] A route back home, by rail",
      slug: "placeholder-travel-rail",
      desk: "travel",
      author_id: authorIds[1],
      excerpt: "[Placeholder dek — travel piece.]",
      body_md: `# [PLACEHOLDER TRAVEL]\n\nReplace via /admin.`,
      status: "published",
      is_cover: 0,
      is_in_conversation: 0,
    },
    {
      title: "[PLACEHOLDER] Which universities are most diaspora-friendly?",
      slug: "placeholder-study-abroad-universities",
      desk: "study-abroad",
      author_id: authorIds[0],
      excerpt: "[Placeholder dek — study abroad piece.]",
      body_md: `# [PLACEHOLDER STUDY ABROAD]\n\nReplace via /admin.`,
      status: "published",
      is_cover: 0,
      is_in_conversation: 0,
    },
  ];

  const now = new Date();
  for (let i = 0; i < articleSeed.length; i++) {
    const a = articleSeed[i];
    const ts = new Date(now.getTime() - i * 86400_000).toISOString();
    await db.execute({
      sql: `INSERT INTO articles (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt, body_md, status, is_cover, is_in_conversation, published_at)
            VALUES (?,?,?,?,?,?,?,?,?,?,?,?)
            ON CONFLICT(slug) DO UPDATE SET
              title=excluded.title, desk=excluded.desk, author_id=excluded.author_id,
              excerpt=excluded.excerpt, body_md=excluded.body_md,
              status=excluded.status, is_cover=excluded.is_cover, is_in_conversation=excluded.is_in_conversation`,
      args: [
        a.title, a.slug, a.desk, a.author_id, null, null,
        a.excerpt, a.body_md, a.status, a.is_cover, a.is_in_conversation, ts,
      ],
    });
  }

  const hof = [
    { name: "[PLACEHOLDER INDUCTEE 1]", slug: "placeholder-inductee-1", honorific: "[Field]", country: "[Country]", bio: "[Replace with a one-paragraph biography via /admin.]", display_order: 1 },
    { name: "[PLACEHOLDER INDUCTEE 2]", slug: "placeholder-inductee-2", honorific: "[Field]", country: "[Country]", bio: "[Replace via /admin.]", display_order: 2 },
    { name: "[PLACEHOLDER INDUCTEE 3]", slug: "placeholder-inductee-3", honorific: "[Field]", country: "[Country]", bio: "[Replace via /admin.]", display_order: 3 },
  ];

  for (const h of hof) {
    await db.execute({
      sql: `INSERT INTO hall_of_fame (name, slug, honorific, country, bio, display_order) VALUES (?,?,?,?,?,?)
            ON CONFLICT(slug) DO UPDATE SET
              name=excluded.name, honorific=excluded.honorific, country=excluded.country,
              bio=excluded.bio, display_order=excluded.display_order`,
      args: [h.name, h.slug, h.honorific, h.country, h.bio, h.display_order],
    });
  }

  console.log(`Seeded ${articleSeed.length} articles, ${authors.length} authors, ${hof.length} Hall of Fame inductees.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
