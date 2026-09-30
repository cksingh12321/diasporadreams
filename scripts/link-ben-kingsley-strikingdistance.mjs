/**
 * Striking-distance fix for /hall-of-fame/ben-kingsley — ranks page 2 for
 * "krishna pandit bhanji" (1,268 impressions / 3mo, 3 clicks) but is orphaned.
 * Push it toward page 1 with real inbound links + fix its own related slugs:
 *   1. Add a Ben Kingsley section to "Hollywood's Indians" (a genuine omission —
 *      the only Indian-origin Best Actor winner) linking to his HoF page.
 *   2. Trailing inbound link from "From Apu to authenticity".
 *   3. Repoint the HoF entry's related_article_slugs to relevant screen pieces.
 * Idempotent.
 */
import { createClient } from "@libsql/client";
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
async function run(sql, args = []) {
  for (let i = 0; i < 6; i++) {
    try { return await db.execute({ sql, args }); }
    catch (e) { if (i === 5) throw e; await new Promise(r => setTimeout(r, 3000)); }
  }
}
const now = new Date().toISOString();
const HOF = "/hall-of-fame/ben-kingsley";

// 1. new section in "Hollywood's Indians"
const section = `## The Oscar that hid its Indian name

There was one towering exception, and it came early. In 1982 — a full generation before *Slumdog* — an actor of Indian descent won the Academy Award for Best Actor, for playing Mohandas Gandhi in Richard Attenborough's *Gandhi*. The name on the credits was **Ben Kingsley**. He had been born **Krishna Pandit Bhanji**, in Yorkshire in 1943, the son of a Gujarati-origin doctor whose family had crossed from India to East Africa to England — and he had taken an English stage name because, by his own account, he feared "Bhanji" would cost him work in a prejudiced industry. It was a triumph and a compromise at once: Indian heritage reached the very top of Hollywood decades ahead of the crossover generation, but only, in 1982, by leaving the Indian name at the door. It is the quiet irony beneath everything that followed — the ones who came after would win with their own names on the poster. *(Read his story in our [Hall of Fame](${HOF}).)*

`;
let r = await run("SELECT body_md FROM articles WHERE slug='hollywood-indians-dev-patel-priyanka-chopra'");
let body = r.rows[0].body_md;
if (!body.includes(HOF)) {
  body = body.replace("## The character actor who crossed over", section + "## The character actor who crossed over");
  await run("UPDATE articles SET body_md=?, updated_at=? WHERE slug='hollywood-indians-dev-patel-priyanka-chopra'", [body, now]);
  console.log("1. added Ben Kingsley section to Hollywood's Indians");
} else console.log("1. = Hollywood's Indians already links Kingsley");

// 2. trailing inbound link from "From Apu to authenticity"
r = await run("SELECT body_md FROM articles WHERE slug='from-apu-to-authenticity-indian-representation-screen'");
if (r.rows.length) {
  let b = r.rows[0].body_md;
  if (!b.includes(HOF)) {
    b = b.trimEnd() + "\n\n*The first Indian-origin actor to reach the top of that ladder did it by changing his name: [Sir Ben Kingsley, born Krishna Pandit Bhanji](" + HOF + ").*";
    await run("UPDATE articles SET body_md=?, updated_at=? WHERE slug='from-apu-to-authenticity-indian-representation-screen'", [b, now]);
    console.log("2. added inbound link from 'From Apu to authenticity'");
  } else console.log("2. = Apu piece already links Kingsley");
}

// 3. repoint HoF related_article_slugs to relevant screen pieces
const rel = "hollywood-indians-dev-patel-priyanka-chopra, from-apu-to-authenticity-indian-representation-screen, diaspora-auteurs-mira-nair-deepa-mehta-gurinder-chadha";
const u = await run("UPDATE hall_of_fame SET related_article_slugs=? WHERE slug='ben-kingsley'", [rel]);
console.log("3. repointed HoF related_article_slugs, rows:", u.rowsAffected);
