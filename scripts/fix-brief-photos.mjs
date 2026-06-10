/**
 * Replace the Picsum placeholder hero images on the 7 news briefs
 * published earlier today with real Unsplash photographs, each
 * relevant to the story's subject. Removes the embarrassing
 * "[Demo photo — replace with editorial image via /admin]" caption.
 *
 * All photo IDs resolved via the Unsplash download endpoint, which
 * returns the canonical images.unsplash.com URL for each.
 */
import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const u = (id) =>
  `https://images.unsplash.com/photo-${id}?w=1600&q=80&auto=format&fit=crop`;

const UPDATES = [
  {
    slug: "h1b-registrations-collapse-fy2027-cap-2026",
    photo: u("1653410772359-0ef817e04207"),
    caption:
      "The United States Capitol. The FY 2027 H-1B cap registration collapsed by nearly 40 per cent year on year. Photo: Wilmer Olano / Unsplash.",
  },
  {
    slug: "uscis-may-2026-memo-green-card-return-home",
    photo: u("1588384153148-ebd739ac430c"),
    caption:
      "The Statue of Liberty. A USCIS Policy Memorandum dated 21 May 2026 redraws the route to permanent residence for temporary-visa holders. Photo: Richard Iwaki / Unsplash.",
  },
  {
    slug: "boong-manipuri-bafta-2026-childrens-film",
    photo: u("1635400138431-0bbde4d01484"),
    caption:
      "A cinema interior. 'Boong' became the first Indian film to win the BAFTA Best Children's and Family Film. Photo: Lennon Cheng / Unsplash.",
  },
  {
    slug: "indian-origin-tech-diplomacy-global-50-2026",
    photo: u("1761301643716-1cf7a6ffb6fe"),
    caption:
      "The United Nations headquarters in New York. Indian-origin leadership in technology-governance institutions reached a new high in the 2026 Tech Diplomacy Global 50. Photo: Maxim Klimashin / Unsplash.",
  },
  {
    slug: "india-trinidad-archival-agreement-girmitiya-2026",
    photo: u("1773266109454-765e229ccc4a"),
    caption:
      "Antique leather-bound books on a shelf. The India-Trinidad archival cooperation agreement supports the diaspora's effort to trace family histories back to the indenture period. Photo: Daniel Brzdęk / Unsplash.",
  },
  {
    slug: "texas-housing-cool-h1b-indian-buyers-2026",
    photo: u("1573208078429-16e423f5f1e3"),
    caption:
      "A suburban American home. Texas markets that depended on Indian-American H-1B buyers for cash-purchase demand are cooling sharply in 2026. Photo: K. Mitch Hodge / Unsplash.",
  },
  {
    slug: "oci-sixth-generation-diaspora-trinidad-2026",
    photo: u("1641409804256-47419b1ec134"),
    caption:
      "The Caribbean coast. India has extended OCI eligibility to the sixth generation of Indo-Trinidadian diaspora — descendants of indentured Girmitiya labourers who arrived in 1845. Photo: Renaldo Matamoro / Unsplash.",
  },
];

let updated = 0;
for (const u of UPDATES) {
  const r = await db.execute({
    sql: "UPDATE articles SET hero_image_url = ?, hero_caption = ?, updated_at = CURRENT_TIMESTAMP WHERE slug = ? RETURNING slug",
    args: [u.photo, u.caption, u.slug],
  });
  if (r.rows.length) {
    updated++;
    console.log(`✓ ${u.slug}`);
  } else {
    console.log(`✗ ${u.slug} (not found)`);
  }
}
console.log(`\n${updated}/${UPDATES.length} briefs updated.`);
