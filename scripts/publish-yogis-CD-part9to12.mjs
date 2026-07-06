/**
 * The Masters Who Crossed the Ocean — Parts 9-12 (series finale).
 * Sivananda · Satchidananda · Neem Karoli Baba · Ramana Maharshi
 * Long-form, verified against Wikipedia (cited inline). Free Commons portraits.
 * Idempotent: ON CONFLICT(slug) DO UPDATE.
 */
import { createClient } from "@libsql/client";
const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });

async function ensureAuthor() {
  const r = await db.execute({ sql: "SELECT id FROM authors WHERE slug = ?", args: ["diasporadreams-newsroom"] });
  if (r.rows.length > 0) return Number(r.rows[0].id);
  const ins = await db.execute({ sql: "INSERT INTO authors (name, slug, bio) VALUES (?, ?, ?) RETURNING id",
    args: ["Diaspora Dreams Newsroom", "diasporadreams-newsroom", "The editorial collective at Diaspora Dreams."] });
  return Number(ins.rows[0].id);
}

const articles = [
  {
    title: "Swami Sivananda: the teacher whose students taught the world",
    slug: "swami-sivananda-divine-life-rishikesh",
    desk: "yoga-spiritualism",
    hero: "https://upload.wikimedia.org/wikipedia/commons/3/34/Swami_Shivananda_Liebe.jpg",
    hero_caption: "Swami Sivananda Saraswati of Rishikesh. Image: Wikimedia Commons (CC BY-SA 3.0).",
    excerpt: "Part 9 of The Masters Who Crossed the Ocean. A doctor who renounced medicine to write 200 books and train the teachers who carried yoga across the world — the hidden hub of the whole story.",
    body_md: `*The Masters Who Crossed the Ocean — Part 9 of 12.*

He is the hub of this whole story. If you have ever taken a yoga class anywhere in the West, the lineage very likely runs, within a generation or two, back to a former physician in Rishikesh who renounced his profession, wrote some two hundred books, and trained the teachers who taught the world.

## The doctor who renounced

He was born **Kuppuswami on 8 September 1887** in Pattamadai, Tamil Nadu. He trained in medicine and [practised as a doctor in British Malaya for about a decade](https://en.wikipedia.org/wiki/Sivananda_Saraswati), with a reputation for treating the poor for free. But conventional medicine, he came to feel, healed only the surface. He abandoned his practice, returned to India in 1924, and at **Rishikesh** was initiated into monastic life by Vishvananda Saraswati — though he kept nursing the sick, opening a charitable dispensary in 1927.

## The Divine Life Society

In **1936 he founded the Divine Life Society**, distributing spiritual literature free of charge, and in 1948 the **Yoga-Vedanta Forest Academy**. His teaching was a deliberate **"Yoga of Synthesis,"** weaving together the four classical paths — *karma* (action), *bhakti* (devotion), *jnana* (knowledge) and *raja* (meditation) — into a programme ordinary people could follow. He distilled it into six words still repeated by his followers: **Serve, Love, Give, Purify, Meditate, Realise.**

## The teacher of teachers

He was astonishingly prolific, the author of **more than two hundred books** on yoga and Vedanta. But his greatest legacy was human. The disciples who passed through his Rishikesh ashram became, between them, some of the most important exporters of yoga in the twentieth century: **Swami Vishnudevananda** (Sivananda Yoga, and the famous "peace planes"), **Swami Satchidananda** (who opens Woodstock in the next part of this series), **Swami Chinmayananda** (the Chinmaya Mission), **Swami Sivananda Radha** and **Swami Venkatesananda**. He died on **14 July 1963** at his ashram by the Ganga — but through those students, his synthesis reached the world.

---

*Next in the series: Swami Satchidananda, the disciple who opened the Woodstock festival.*

*Sources: [Wikipedia: Sivananda Saraswati](https://en.wikipedia.org/wiki/Sivananda_Saraswati).*`,
  },
  {
    title: "Swami Satchidananda: the saint who opened Woodstock",
    slug: "swami-satchidananda-woodstock-integral-yoga",
    desk: "yoga-spiritualism",
    hero: "https://upload.wikimedia.org/wikipedia/commons/1/1b/Swami_Satchidananda_in_Yogaville_2.jpg",
    hero_caption: "Swami Satchidananda at Yogaville, Virginia. Image: Wikimedia Commons (CC BY-SA 4.0).",
    excerpt: "Part 10 of The Masters Who Crossed the Ocean. In orange robes before half a million young Americans, he opened the Woodstock festival — the most improbable pulpit an Indian master ever stood at.",
    body_md: `*The Masters Who Crossed the Ocean — Part 10 of 12.*

On **15 August 1969**, a bearded swami in flowing orange robes descended by helicopter to a stage in upstate New York, sat down before some half a million young Americans, and opened the Woodstock festival. It was the most improbable pulpit any Indian master ever stood at — and Swami Satchidananda made it his.

## From Coimbatore to Rishikesh

He was born **C. K. Ramaswamy Gounder on 22 December 1914**, near Coimbatore in Tamil Nadu, into a prosperous family, and worked in business until his young wife died and grief turned him into a seeker. He studied briefly with **Sri Aurobindo** and at the ashram of **Ramana Maharshi** — both of whom appear in this series — before finding his guru in **Sivananda** at Rishikesh, who [ordained him in 1949](https://en.wikipedia.org/wiki/Satchidananda_Saraswati) and gave him the name meaning "existence, consciousness, bliss."

## Woodstock

The West reached him through its artists. In **1966 the pop artist Peter Max** and others brought him to New York, where he founded the **Integral Yoga Institute**. Then came Woodstock. Echoing Vivekananda's Chicago address of 1893 — where this series began — he greeted the crowd as **"Brothers and Sisters of America,"** told them that **"music is the celestial sound that controls the whole universe,"** and led half a million people in chanting Sanskrit mantras. Two years later the jazz musician **Alice Coltrane** named an album *Journey in Satchidananda* in his honour.

## Yogaville — and an honest shadow

He built **Yogaville** in Virginia and the **LOTUS — Light Of Truth Universal Shrine** — an interfaith temple expressing his signature teaching, **"Truth is One, Paths are Many."** He was a genuine early pioneer of interfaith dialogue in America.

An honest profile cannot stop there. From **1991, Satchidananda faced public allegations of sexual misconduct** from former students; protesters appeared at his events, and several board members of his organisation resigned. He **denied the allegations**, no criminal charges were brought, and many devotees remained loyal — but the accusations complicate, without erasing, a life that genuinely globalised yoga. He died on **19 August 2002** after speaking at a peace conference in Chennai.

---

*Next in the series: Neem Karoli Baba, the Himalayan saint behind* Be Here Now.

*Sources: [Wikipedia: Satchidananda Saraswati](https://en.wikipedia.org/wiki/Satchidananda_Saraswati).*`,
  },
  {
    title: "Neem Karoli Baba: the guru behind Be Here Now",
    slug: "neem-karoli-baba-be-here-now",
    desk: "yoga-spiritualism",
    hero: "https://upload.wikimedia.org/wikipedia/commons/6/68/Neem_Karoli_baba.jpg",
    hero_caption: "Neem Karoli Baba, known to his devotees as Maharaj-ji. Image: Wikimedia Commons (CC0).",
    excerpt: "Part 11 of The Masters Who Crossed the Ocean. He never came west, gave no lectures, and left almost no record of his life — yet through the Americans who sat with him, he may have shaped Western spirituality more intimately than any guru in this series.",
    body_md: `*The Masters Who Crossed the Ocean — Part 11 of 12.*

He never came to the West. He gave no public lectures, founded no system, and left almost no record of his own life. Yet Neem Karoli Baba — "Maharaj-ji" to his devotees — may have shaped Western spirituality more intimately than any guru in this series, because of the people who came to sit with him, wrapped in a blanket, in the foothills of the Himalayas.

## The unknown saint

What is verifiable about his early life is little. He was born perhaps **around 1900 in Uttar Pradesh**; the biography is [genuinely uncertain](https://en.wikipedia.org/wiki/Neem_Karoli_Baba), as he discouraged any record of himself. A lifelong devotee of **Hanuman**, he established dozens of Hanuman temples and ashrams across north India — most famously **Kainchi Dham**, built near Nainital in 1964. His teaching was disarmingly plain: *love everyone, serve everyone, remember God.*

## Be Here Now

His fame in the West came through a single follower. The Harvard psychologist **Richard Alpert** met him in the late 1960s, became **Ram Dass**, and wrote **_Be Here Now_ (1971)** — a book that introduced a whole generation of Western seekers to Maharaj-ji and to Eastern spirituality. Others followed and carried pieces of him home: **Krishna Das** and **Bhagavan Das** (Jeffrey Kagel), whose devotional chanting helped seed the kirtan now heard in Western yoga studios, and **Larry Brilliant**, who went on to help eradicate smallpox and to found the Seva Foundation.

## The Silicon Valley talisman

The legend kept growing after his death. **Steve Jobs** is said to have journeyed to India hoping to meet him — arriving, by most accounts, after Maharaj-ji had died — and reports place **Mark Zuckerberg** at Kainchi Dham years later, seeking inspiration. A barefoot saint who shunned publicity became, improbably, a touchstone for the founders of Silicon Valley.

He died on **11 September 1973 in Vrindavan**. He crossed no ocean himself — but through his Western devotees, and the book one of them wrote, his presence did.

---

*Next, the series concludes: Ramana Maharshi, the silent sage of Arunachala.*

*Sources: [Wikipedia: Neem Karoli Baba](https://en.wikipedia.org/wiki/Neem_Karoli_Baba).*`,
  },
  {
    title: "Ramana Maharshi: the silent sage of Arunachala",
    slug: "ramana-maharshi-self-inquiry-arunachala",
    desk: "yoga-spiritualism",
    hero: "https://upload.wikimedia.org/wikipedia/commons/9/9c/Ramana-Maharshi-sit.jpg",
    hero_caption: "Ramana Maharshi at Arunachala. Image: Public domain, via Wikimedia Commons.",
    excerpt: "Part 12 of The Masters Who Crossed the Ocean. He never travelled, rarely spoke, and taught a single question — yet 'Who am I?' and the silence of the man who asked it reshaped how the West understands the self.",
    body_md: `*The Masters Who Crossed the Ocean — Part 12 of 12.*

This series ends where the spiritual path itself points — inward, and in silence. Ramana Maharshi never travelled, rarely spoke, and taught a single question. Yet that question — "Who am I?" — and the still presence of the man who asked it drew the world to a hill in south India, and reshaped how the West understands the self.

## The boy who "died"

He was born **Venkataraman Iyer on 30 December 1879** in Tiruchuzhi, Tamil Nadu. At about sixteen, in **July 1896**, he was seized by a sudden, overwhelming fear of death. Instead of fleeing it, [he lay down and let himself "die"](https://en.wikipedia.org/wiki/Ramana_Maharshi) — and in that experience realised, with total finality, that the body perishes but the Self, pure awareness, does not. The realisation never left him.

## Arunachala

Six weeks later, on **29 August 1896**, he quietly left home and travelled to the sacred hill **Arunachala**, at Tiruvannamalai, arriving on **1 September 1896**. He never left it again. For years he sat absorbed in caves at the foot of the hill, so lost in inner stillness that he barely ate and had to be tended by others.

## "Who am I?"

His method was **self-inquiry** — *atma-vichara*: to turn attention inward and ask, persistently, "Who am I?" until the false, separate self dissolves into the awareness behind it. The little text **_Nan Yar?_ ("Who Am I?")** set it down. But his deepest teaching was **silence** — the wordless transmission of his presence to those who simply sat with him.

## The world comes to the hill

**Sri Ramanasramam** grew up around him. His fame reached the West when the British writer **Paul Brunton** published *A Search in Secret India* in 1934; **Somerset Maugham** modelled the sage in *The Razor's Edge* on him; **Paramahansa Yogananda** came to visit. He became the fountainhead of the modern Western fascination with **Advaita**, non-duality — the teaching that there is only one Self, and you are already it. He died of cancer on **14 April 1950**, having refused to cling to the body: "Why are you so attached to this body? Let it go."

## The bridge

Twelve masters, from Vivekananda's four words in Chicago in 1893 to Ramana's silence at Arunachala — between them they carried India's inner life across the oceans and changed how a large part of the world now breathes, sits, and asks what it is. Some built institutions; some wrote books that sold in the millions; some, like Ramana, built nothing at all and drew the world anyway. The bridge they made is the one the diaspora still crosses, in every studio and meditation hall where an Indian word is spoken far from India.

---

*This concludes The Masters Who Crossed the Ocean.*

*Sources: [Wikipedia: Ramana Maharshi](https://en.wikipedia.org/wiki/Ramana_Maharshi).*`,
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
      sql: `INSERT INTO articles (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt, body_md, status, is_cover, is_in_conversation, is_sponsored, is_brief, published_at, created_at, updated_at)
            VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
            ON CONFLICT(slug) DO UPDATE SET title=excluded.title, desk=excluded.desk, author_id=excluded.author_id, hero_image_url=excluded.hero_image_url, hero_caption=excluded.hero_caption, excerpt=excluded.excerpt, body_md=excluded.body_md, status=excluded.status, is_brief=excluded.is_brief, updated_at=excluded.updated_at`,
      args: [a.title, a.slug, a.desk, authorId, a.hero, a.hero_caption, a.excerpt, a.body_md, "published", 0, 0, 0, 0, ts, ts, ts],
    });
    ok++; console.log(`✓ ${a.title.slice(0, 60)}`);
  } catch (e) { console.error(`✗ ${a.slug}: ${e.message}`); }
}
console.log(`\n${ok}/${articles.length} published (Parts 9-12).`);
