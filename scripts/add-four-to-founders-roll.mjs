/**
 * Add four more figures to the Founders' Roll, bringing the total to 24.
 *
 * Picks chosen to fill specific gaps in the original 20:
 *   - Sir Ben Kingsley: film acting (the Roll's first major actor)
 *   - Ravi Shankar: music (the Roll's first major musician, posthumous)
 *   - Mindy Kaling: contemporary entertainment (also adds another woman)
 *   - Basdeo Panday: politics (a third long-tail diaspora figure, posthumous)
 *
 * All photo filenames were HEAD-checked against Wikimedia Commons
 * Special:FilePath before being committed to this script.
 *
 * Idempotent: ON CONFLICT(slug) DO UPDATE.
 */
import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const wm = (filename, width = 900) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=${width}`;

// Continues the display_order sequence from the original 20.
const STARTING_ORDER = 21;

const ENTRIES = [
  {
    name: "Sir Ben Kingsley",
    slug: "ben-kingsley",
    honorific: "Sir",
    field: "Actor",
    country: "United Kingdom",
    photo: "Ben Kingsley art.jpg",
    birth_year: 1943,
    death_year: null,
    is_posthumous: 0,
    citation:
      "Born Krishna Pandit Bhanji, in Snainton, Yorkshire, in 1943 — son of Rahimtulla Harji Bhanji, a doctor of Kenyan-Gujarati Ismaili origin who had moved to England in the 1930s, and Anna Lyna Mary, an English fashion model and actor. Took the stage name in 1966; spent fifteen years in repertory theatre and the Royal Shakespeare Company before Richard Attenborough cast him as Mohandas Karamchand Gandhi in 1982. The Academy Award for Best Actor followed for that performance, then the BAFTA, then the Golden Globe, then four decades of stage and film work that has not stopped — *Schindler's List*, *Sexy Beast*, *House of Sand and Fog*, *Hugo*, *Iron Man 3*, *Operation Finale*. Knighted in 2002. The diaspora's case study in how a half-Gujarati boy from a Yorkshire seaside town ended up, for one global cinematic generation, being the face of India's independence on screen.",
  },
  {
    name: "Pandit Ravi Shankar",
    slug: "ravi-shankar",
    honorific: "Pandit",
    field: "Sitar maestro, composer",
    country: "United States / India",
    photo: "Ravi Shankar.jpg",
    birth_year: 1920,
    death_year: 2012,
    is_posthumous: 1,
    citation:
      "The sitar player who taught the world what a sitar is. Born in Varanasi in 1920, trained from his teens by Allauddin Khan at Maihar, and from the mid-1950s the principal cultural ambassador of Indian classical music to a West that had not previously been listening. The friendship and tutelage of George Harrison — Beatles, Monterey, Woodstock, the Concert for Bangladesh — gave him a stadium-rock visibility unprecedented for a classical musician of any tradition. Behind the popular fame sat the actual life's work: the deep ragas, the compositions for sitar and orchestra, the founding of music schools in Bombay and in Los Angeles, the half-century teaching position at the University of California, San Diego. Five Grammys. Three Padma honours. Father of Anoushka Shankar and Norah Jones, both major artists in their own right. Died in San Diego, 11 December 2012.",
  },
  {
    name: "Mindy Kaling",
    slug: "mindy-kaling",
    honorific: null,
    field: "Writer, producer, actor",
    country: "United States",
    photo: "Mindy Kaling.jpg",
    birth_year: 1979,
    death_year: null,
    is_posthumous: 0,
    citation:
      "Born Vera Mindy Chokalingam in Cambridge, Massachusetts, in 1979 to Tamil obstetrician and architect parents who had migrated from India by way of Nigeria. Dartmouth, then in 2004 a writers' room at *The Office* at the age of twenty-four — the youngest writer the show had hired, the only woman of colour in the room, and from 2005 also a recurring cast member as Kelly Kapoor. Created and starred in *The Mindy Project*, the first prime-time American comedy with a woman of South Asian descent as its lead. Created *Never Have I Ever* for Netflix in 2020 — three full seasons of a comedy with a Tamil-Indian-American teenage girl at the centre, written by writers who had lived that house. The diaspora's most consequential figure in contemporary US scripted comedy. The bar she lifted was not just for herself.",
  },
  {
    name: "Basdeo Panday",
    slug: "basdeo-panday",
    honorific: null,
    field: "Politician, lawyer, union organiser",
    country: "Trinidad and Tobago",
    photo: "Basdeo Panday.jpg",
    birth_year: 1933,
    death_year: 2024,
    is_posthumous: 1,
    citation:
      "The first Indo-Trinidadian Prime Minister of Trinidad and Tobago — and the first Indian-origin head of government anywhere in the English-speaking Caribbean. Grandson of Bhojpuri indentured labourers, son of cane-cutters in the Couva district. Earned his law degree in London on a sugar workers' union scholarship in the 1960s. Returned home to lead the union, then the political movement that emerged from it. Founded the United National Congress in 1989. Won the 1995 general election against the establishment People's National Movement, governed until 2001, and spent the next two decades as the elder statesman of the Indo-Caribbean political tradition. The Girmitiya story's first Caribbean prime ministerial endpoint. Died in San Fernando on 1 January 2024, age ninety. A state funeral followed. The country is still arguing about him, which is the right level of public engagement to have with the figure who broke a four-decade political monopoly.",
  },
];

const NOW = Date.now();
let inserted = 0;
let updated = 0;

for (let i = 0; i < ENTRIES.length; i++) {
  const f = ENTRIES[i];
  const photoUrl = wm(f.photo);

  // HEAD-check the photo before inserting
  let status;
  try {
    const r = await fetch(photoUrl, { method: "HEAD", redirect: "follow" });
    status = r.status;
  } catch (e) {
    status = "err";
  }
  if (status !== 200) {
    console.error(`✗ photo URL not reachable (${status}) for ${f.name}`);
    process.exit(1);
  }

  const displayOrder = STARTING_ORDER + i;
  const ts = new Date(NOW - i * 60_000).toISOString();
  const result = await db.execute({
    sql: `INSERT INTO hall_of_fame
            (name, slug, honorific, country, photo_url, citation, field,
             birth_year, death_year, is_posthumous, category, cohort_year,
             display_order, inducted_at)
          VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)
          ON CONFLICT(slug) DO UPDATE SET
            name=excluded.name, honorific=excluded.honorific,
            country=excluded.country, photo_url=excluded.photo_url,
            citation=excluded.citation, field=excluded.field,
            birth_year=excluded.birth_year, death_year=excluded.death_year,
            is_posthumous=excluded.is_posthumous, category=excluded.category,
            display_order=excluded.display_order`,
    args: [
      f.name, f.slug, f.honorific, f.country, photoUrl, f.citation, f.field,
      f.birth_year, f.death_year, f.is_posthumous, "founders-roll", null,
      displayOrder, ts,
    ],
  });
  if (result.rowsAffected === 1) inserted++;
  else updated++;
  console.log(`✓ ${f.name}  (photo ${status})`);
}

console.log(`\nDone. ${inserted} new, ${updated} updated. Founders' Roll now has 24 figures.`);
