/**
 * Seeds demo photos onto articles + Hall of Fame inductees that don't yet
 * have one. Uses picsum.photos with a deterministic seed so the same row
 * always gets the same image.
 */
import { createClient } from "@libsql/client";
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

async function main() {
  const articles = (await db.execute(
    `SELECT id, slug FROM articles WHERE hero_image_url IS NULL OR hero_image_url = ''`
  )).rows as unknown as { id: number; slug: string }[];

  for (const a of articles) {
    const url = `https://picsum.photos/seed/${encodeURIComponent(a.slug)}/1600/1000`;
    await db.execute({
      sql: `UPDATE articles SET hero_image_url = ?, hero_caption = COALESCE(hero_caption, ?) WHERE id = ?`,
      args: [url, "[Demo photo — replace via /admin]", a.id],
    });
  }

  const inductees = (await db.execute(
    `SELECT id, slug FROM hall_of_fame WHERE photo_url IS NULL OR photo_url = ''`
  )).rows as unknown as { id: number; slug: string }[];

  for (const h of inductees) {
    const url = `https://picsum.photos/seed/${encodeURIComponent("hof-" + h.slug)}/600/600`;
    await db.execute({
      sql: `UPDATE hall_of_fame SET photo_url = ? WHERE id = ?`,
      args: [url, h.id],
    });
  }

  console.log(`Set demo hero on ${articles.length} articles, demo portrait on ${inductees.length} inductees.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
