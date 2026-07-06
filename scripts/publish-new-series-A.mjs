/**
 * New series launch — Batch A (Parts 1 of four new series).
 * Children of the Girmit · The Living Gurus · The Diaspora Plate · Power Abroad
 * Every fact verified against Wikipedia (cited inline). Images are free/licensed.
 * Idempotent: ON CONFLICT(slug) DO UPDATE.
 */
import { createClient } from "@libsql/client";

const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });

async function ensureAuthor() {
  const r = await db.execute({ sql: "SELECT id FROM authors WHERE slug = ?", args: ["diasporadreams-newsroom"] });
  if (r.rows.length > 0) return Number(r.rows[0].id);
  const ins = await db.execute({
    sql: "INSERT INTO authors (name, slug, bio) VALUES (?, ?, ?) RETURNING id",
    args: ["Diaspora Dreams Newsroom", "diasporadreams-newsroom", "The editorial collective at Diaspora Dreams."],
  });
  return Number(ins.rows[0].id);
}

const articles = [
  {
    title: "Mauritius: the island where indenture built a nation",
    slug: "girmit-mauritius-indo-mauritian-story",
    desk: "heritage",
    hero: "https://upload.wikimedia.org/wikipedia/commons/a/a1/Aapravasi_Ghat_2019-09-27_%282%29.jpg",
    hero_caption: "The Aapravasi Ghat in Port Louis — the immigration depot where indentured Indians first set foot in Mauritius. Image: Wikimedia Commons (CC BY-SA 4.0).",
    excerpt: "Part 1 of Children of the Girmit. Nearly 700,000 indentured Indians passed through a single stone depot in Port Louis — and their descendants became the majority, and the rulers, of an Indian Ocean nation.",
    body_md: `*Children of the Girmit — Part 1.*

When Britain abolished slavery across its empire in 1834, the plantations did not stop needing labour — they simply changed how they got it. The new system was indenture: contract workers, mostly from India, bound for a term of years. And the very first place the British tried it, the laboratory for everything that followed, was a small island in the Indian Ocean. Mauritius is where the Girmitiya story begins.

## The depot at Port Louis

Between 1834 and 1920, [nearly 700,000 indentured Indian labourers arrived at the Aapravasi Ghat](https://en.wikipedia.org/wiki/Indo-Mauritians), an immigration depot on the harbour of Port Louis. Mauritius was the British Empire's single largest recipient of indentured Indians anywhere in the world — the place colonial administrators called the "Great Experiment." The worn steps where new arrivals first came ashore still stand, and in 2006 they were inscribed as a **UNESCO World Heritage Site**: the spot from which the modern history of the indenture diaspora is dated.

## From the Bhojpuri belt

The great majority came from the Bhojpuri-speaking districts of Bihar and eastern Uttar Pradesh, with smaller numbers of Tamils, Telugus and Marathis among them. They came under the *girmit* — the "agreement" that gave the diaspora its name — to cut and crush sugar cane for wages that were low and conditions that were often brutal. Many never went back. They built villages, temples and mosques, married, and turned a term of indenture into permanent settlement.

## A majority made

The result is unique in the diaspora. Indo-Mauritians today are about **65.7% of the island's population** (2011 census) — not a minority preserving its heritage against the odds, but the demographic core of an entire country. The descendants of cane-cutters became its teachers, traders, civil servants and leaders.

## The language that faded

What has not survived as strongly is the mother tongue. **Bhojpuri**, once the everyday speech of the Indo-Mauritian village, has declined sharply — spoken by just **5.1% of the population in 2022, down from 12.1% in 2000** — as Creole and English took over daily life. Hindi, Tamil, Urdu, Telugu and Marathi endure largely in temples, ceremonies and cultural schooling, carried more by faith than by conversation.

## Cane to cabinet

The clearest measure of how completely the Girmitiya remade Mauritius is its politics. **Sir Seewoosagur Ramgoolam**, the descendant of indentured labourers, led the island to independence in 1968 and became its first prime minister, revered as the father of the nation. **Sir Anerood Jugnauth**, another Indo-Mauritian, would dominate its politics for decades as both prime minister and president. The island that was built to receive the indentured ended up governed by their grandchildren.

That is the thread this series follows across the old plantation colonies — Trinidad, Guyana, Fiji, Suriname, South Africa. But nowhere did the experiment go further than on the island where it began.

---

*Next in the series: Trinidad and Tobago, where the descendants of indenture built a culture all their own.*

*Sources: [Wikipedia: Indo-Mauritians](https://en.wikipedia.org/wiki/Indo-Mauritians) · [UNESCO World Heritage: Aapravasi Ghat](https://whc.unesco.org/en/list/1227/).*`,
  },

  {
    title: "Sadhguru: the mystic with a global megaphone",
    slug: "living-gurus-sadhguru-jaggi-vasudev-isha",
    desk: "yoga-spiritualism",
    hero: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Adiyogi-3-Isha_yoga_centre-coimbatore-India.jpg",
    hero_caption: "The 112-foot Adiyogi Shiva bust at the Isha Yoga Center near Coimbatore, consecrated in 2017. Image: Wikimedia Commons (CC BY-SA 4.0).",
    excerpt: "Part 1 of The Living Gurus. From a motorcycle and a meditation centre in Tamil Nadu, Jaggi Vasudev built one of the most-followed — and most-debated — spiritual brands of the age.",
    body_md: `*The Living Gurus — Part 1.*

The companion to our historical series begins in the present tense. Where *The Masters Who Crossed the Ocean* traced the figures who carried Indian spirituality abroad a century ago, this series looks at the living gurus who command global, diaspora-spanning movements today — their reach, and the criticism that comes with it. Few embody both as completely as Sadhguru.

## The biker-mystic

He was born **Jagadish "Jaggi" Vasudev on 3 September 1957 in Mysore**, [by his account an ordinary, motorcycle-loving young man](https://en.wikipedia.org/wiki/Jaggi_Vasudev) until a moment of overwhelming spiritual experience on a hill in his twenties redirected his life. In **1992 he founded the Isha Foundation**, and in **1994 established the Isha Yoga Center** near Coimbatore, at the foot of the Velliangiri hills, which has grown into a sprawling campus and the base of a worldwide operation.

## The brand

What sets Sadhguru apart from the gurus of the past is the medium. He is a creature of the stage and the screen — fluent, quotable, relentlessly available on YouTube and at packed arena events from London to Los Angeles. His flagship programme, **Inner Engineering**, has run for hundreds of thousands of participants, and his book *Inner Engineering: A Yogi's Guide to Joy* became a *New York Times* bestseller. In **2017 he consecrated the Adiyogi**, a **112-foot bust of Shiva** recognised by Guinness World Records as the world's largest, now a pilgrimage and tourist landmark in its own right.

## Beyond the ashram

He has pushed well past meditation into mass environmental campaigning: **Rally for Rivers** (2017), **Cauvery Calling** (2019) and the **Journey to Save Soil** (a 2022 motorcycle expedition across Europe and Asia), and he addressed the UN's desertification convention that year. In **2017 the Government of India awarded him the Padma Vibhushan**, the country's second-highest civilian honour. His diaspora following — Indian-origin professionals across the West especially — is enormous.

## The criticism

A profile that only catalogued the reach would not be honest. Sadhguru has been widely **criticised for promoting pseudoscientific claims** — among them his advocacy of mercury in traditional practice, despite its toxicity and international restrictions, and assertions about "solidifying" mercury that scientists have publicly rejected. Environmentalists have accused some of his river and soil campaigns of **"greenwashing"** — long on spectacle, they argue, and short on measurable ecological result. The Isha Foundation has also faced scrutiny over land use and forest clearances near its Coimbatore campus.

None of that has dented the devotion of his followers, and supporters counter that the campaigns have genuinely raised public awareness. But the gap between the adulation and the criticism is itself part of the modern guru story — a story in which reach, branding and controversy travel together.

## The present-tense guru

Sadhguru is, more than anything, proof of how the role has changed. The masters of the last century crossed oceans by ship and built institutions that outlived them. Today's guru crosses them at the speed of a video upload, addressing millions at once. Whether that makes the message deeper or thinner is exactly the debate this series will keep returning to.

---

*Next in the series: Sri Sri Ravi Shankar and the breath-based empire of the Art of Living.*

*Sources: [Wikipedia: Jaggi Vasudev](https://en.wikipedia.org/wiki/Jaggi_Vasudev) · [Isha Foundation](https://isha.sadhguru.org/).*`,
  },

  {
    title: "How Britain made chicken tikka masala its own",
    slug: "diaspora-plate-britain-chicken-tikka-masala",
    desk: "culture",
    hero: "https://images.unsplash.com/photo-1680993032090-1ef7ea9b51e5?w=1600&q=80&auto=format&fit=crop",
    hero_caption: "An Indian meal laid out to share. Photo: Zoshua Colah / Unsplash.",
    excerpt: "Part 1 of The Diaspora Plate. A dish nobody in India had quite eaten became, in the hands of Bangladeshi cooks in Britain, the country's unofficial national meal — and a perfect parable of how diaspora food is made.",
    body_md: `*The Diaspora Plate — Part 1.*

Diaspora food is not Indian food transplanted. It is something new, invented in exile, shaped as much by the new country as the old. No dish proves it better than chicken tikka masala — orange, creamy, mild, ubiquitous in Britain, and not quite a thing that existed in India at all.

## A disputed birth

Where it came from is genuinely contested, and the confusion is part of the story. The most-told origin places it in **Glasgow**, where the Bangladeshi chef **Ali Ahmed Aslam** of the Shish Mahal restaurant is said to have [improvised a sauce from a tin of condensed tomato soup and spices](https://en.wikipedia.org/wiki/Chicken_tikka_masala) for a customer who complained his chicken was too dry. It is a lovely tale — and a shaky one. Other restaurateurs claimed the dish first, and the London restaurateur Iqbal Wahhab once admitted he had simply *invented* the famous soup-tin story "to entertain journalists." What food historians broadly agree on is less romantic but more telling: the dish "was most certainly invented in Britain, probably by a Bangladeshi chef," in the curry houses of the 1960s.

## The Bangladeshi curry house

That detail — *Bangladeshi* — is the hidden history of the British "Indian" restaurant. For decades, the great majority of Britain's Indian restaurants were run not by Indians but by Bangladeshis, largely from the Sylhet region. London's **Veeraswamy**, opened in **1926**, is the oldest surviving Indian restaurant in the country; from **1968**, curry houses began installing Punjabi-style **tandoor** ovens, adding the chargrilled chicken tikka and naan that the masala sauce would later smother. The "Indian" on the British high street was, in truth, a pan-subcontinental diaspora creation.

## A national dish, declared

By 2001 the dish had travelled so far into British life that the Foreign Secretary made it a metaphor for the country itself. **Robin Cook** declared chicken tikka masala "**a true British national dish — not only because it is the most popular, but because it is a perfect illustration of the way Britain absorbs and adapts external influences.**" By 2010 it was the most popular order in British curry houses; for years it ranked among the best-selling supermarket ready meals in the land.

## Authenticity, and its discontents

Not everyone celebrated. Critics — "both middle-class white Britons and better-off South Asians," as one account puts it — mocked the dish as inauthentic, a watered-down fantasy of Indian cooking. The food scholar Raghavan Iyer noted that the *authentic* tikka had no sauce at all; the gravy was the British addition. But that is exactly the point of diaspora food: authenticity is the wrong test. Chicken tikka masala is not bad Indian food. It is good *British-Indian* food — a genuine new cuisine, born of migration, that "took on a personality of its own."

That is the lens this series brings to the diaspora plate, from Trinidad's doubles to South Africa's bunny chow: not what's authentic, but what migration cooked up when an old kitchen met a new country.

---

*Next in the series: Trinidad, where the roti and the doubles became a national street food.*

*Sources: [Wikipedia: Chicken tikka masala](https://en.wikipedia.org/wiki/Chicken_tikka_masala).*`,
  },

  {
    title: "Rishi Sunak: from a Southampton surgery to No. 10",
    slug: "power-abroad-rishi-sunak-first-british-indian-pm",
    desk: "politics",
    hero: "https://upload.wikimedia.org/wikipedia/commons/3/30/Official_Portrait_of_Prime_Minister_Rishi_Sunak_%28crop_with_flag%29.jpg",
    hero_caption: "Rishi Sunak's official portrait as Prime Minister. Image: UK Government, Open Government Licence v3.0, via Wikimedia Commons.",
    excerpt: "Part 1 of Power Abroad. The grandson of Punjabi migrants became the United Kingdom's first British Indian prime minister — and lit Diwali lamps on the steps of Downing Street.",
    body_md: `*Power Abroad — Part 1.*

The Indian diaspora's rise is most visible where power is. Across the West and the old indenture colonies, people of Indian origin now sit in cabinets and presidential palaces. This series profiles them — and it opens with the man who reached the top of British politics.

## A three-continent journey

**Rishi Sunak was born on 12 May 1980 in Southampton**, on England's south coast — but [his family's road there ran through East Africa](https://en.wikipedia.org/wiki/Rishi_Sunak). His paternal grandfather left **Gujranwala** (in present-day Pakistan) for Nairobi in 1935; his maternal grandfather moved from **Ludhiana**, in Indian Punjab, to Tanzania. Both of Sunak's parents came to Britain in **1966**, part of the twice-migrant South Asian wave that moved from the subcontinent to Africa and then to the United Kingdom. His father was a GP; his mother ran a local pharmacy — the small-business, professional immigrant story in its classic form.

## Winchester, Oxford, Stanford

He was educated at **Winchester College**, read philosophy, politics and economics at **Oxford** (a first, in 2001), and took an **MBA at Stanford as a Fulbright Scholar** in 2006. In California he met **Akshata Murty**, whom he married in 2009 — the daughter of **N. R. Narayana Murthy, co-founder of Infosys**, one of India's signature technology companies. It is a marriage that ties the British prime minister's household directly to the Indian business establishment.

## The fast climb

After a career in finance, Sunak entered Parliament in **2015** as MP for Richmond in Yorkshire. His ascent was startlingly quick: **Chancellor of the Exchequer by February 2020**, steering the economy through the pandemic, and then, on **25 October 2022**, **Prime Minister** — the **first British Asian, and first Hindu, to hold the office**, and at 42 the youngest since 1812.

## Hindu in Downing Street

Sunak has been openly observant in a way no predecessor was. He has spoken of taking his parliamentary oath on the **Bhagavad Gita**, and as Chancellor he lit **Diwali lamps on the steps of Downing Street** — images that travelled around the Indian-origin world as a marker of arrival. For millions in the diaspora, the symbolism was the substance: a brown, Hindu son of immigrants at the very centre of the former imperial power.

## The verdict, and the meaning

His premiership was short. It ended on **5 July 2024**, after the Conservatives lost the general election to Labour — a defeat that placed him among the shortest-serving modern prime ministers and one whose record voters judged harshly. But this series is not a scorecard of policy; it is a map of where the diaspora has reached. And whatever history makes of his government, the bare fact remains remarkable: within two generations, a family that crossed three continents with little produced the person who governed Britain.

That is the pattern *Power Abroad* will trace — from Washington to Lisbon to Port of Spain — the diaspora's steady, improbable arrival at the top table.

---

*Next in the series: Kamala Harris and the Indian thread in American power.*

*Sources: [Wikipedia: Rishi Sunak](https://en.wikipedia.org/wiki/Rishi_Sunak).*`,
  },
];

const authorId = await ensureAuthor();
const NOW = Date.now();
let ok = 0;
for (let i = 0; i < articles.length; i++) {
  const a = articles[i];
  const ts = new Date(NOW - i * 60_000).toISOString();
  try {
    await db.execute({
      sql: `INSERT INTO articles
              (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt,
               body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief,
               published_at, created_at, updated_at)
            VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
            ON CONFLICT(slug) DO UPDATE SET
              title=excluded.title, desk=excluded.desk, author_id=excluded.author_id,
              hero_image_url=excluded.hero_image_url, hero_caption=excluded.hero_caption,
              excerpt=excluded.excerpt, body_md=excluded.body_md, status=excluded.status,
              is_brief=excluded.is_brief, updated_at=excluded.updated_at`,
      args: [a.title, a.slug, a.desk, authorId, a.hero, a.hero_caption, a.excerpt, a.body_md,
             "published", 0, 0, 0, 0, ts, ts, ts],
    });
    ok++;
    console.log(`✓ ${a.desk.padEnd(17)} ${a.title.slice(0, 55)}`);
  } catch (e) {
    console.error(`✗ FAILED ${a.slug}: ${e.message}`);
  }
}
console.log(`\n${ok}/${articles.length} published (Batch A).`);
