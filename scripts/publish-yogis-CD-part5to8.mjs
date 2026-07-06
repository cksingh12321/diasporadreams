/**
 * The Masters Who Crossed the Ocean — Parts 5-8.
 * Maharishi Mahesh Yogi · Prabhupada · Sri Aurobindo · Anandamayi Ma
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
    title: "Maharishi Mahesh Yogi: the guru the Beatles made famous",
    slug: "maharishi-mahesh-yogi-transcendental-meditation",
    desk: "yoga-spiritualism",
    hero: "https://upload.wikimedia.org/wikipedia/commons/8/8e/Maharishi_Huntsville_Jan_1978A.JPG",
    hero_caption: "Maharishi Mahesh Yogi, photographed in 1978. Image: Wikimedia Commons (CC BY-SA 3.0).",
    excerpt: "Part 5 of The Masters Who Crossed the Ocean. He turned meditation into something anyone could do in twenty minutes — and for one luminous moment in 1968, the most famous band on earth came to sit at his feet.",
    body_md: `*The Masters Who Crossed the Ocean — Part 5 of 12.*

Some masters crossed the ocean to teach the few. Maharishi Mahesh Yogi crossed it to teach the millions — and for one strange, luminous moment in 1968 he was the most famous guru on earth, because the most famous band on earth had come to sit at his feet.

## The physicist who became a monk

He was born **Mahesh Prasad Varma**, on a date that remains genuinely uncertain — [accounts give 1911, 1917 or 1918](https://en.wikipedia.org/wiki/Maharishi_Mahesh_Yogi) — in the Central Provinces of British India. Unusually for a future guru, he took a **physics degree from Allahabad University in 1942** before becoming a close assistant to **Swami Brahmananda Saraswati**, the Shankaracharya of Jyotir Math — the master he revered as "Guru Dev" and credited for everything that followed.

## Transcendental Meditation

After Guru Dev's death in 1953 and two years of seclusion, he emerged in the mid-1950s teaching a technique he called **Transcendental Meditation** — TM. Its genius was its simplicity: no renunciation, no doctrine, no religion required — just a personal mantra, practised twice a day for twenty minutes, that anyone could learn. From his first world tour in **1958–59**, he built meditation centres across Asia, Europe and America.

## The Beatles in Rishikesh

His leap to global fame came in **1967–68**, when **The Beatles** embraced him. In **February 1968 the band travelled to his ashram in Rishikesh** — a worldwide media event that turned TM into a household word and made the Maharishi the very face of Eastern spirituality for the Western counterculture. The friendship later soured amid rumours of impropriety toward the actress Mia Farrow — claims his defenders, George Harrison among them, dismissed. But by then the publicity was done, and it was priceless.

## The meditation empire

He went on to build an organisation unlike any guru before him: **Maharishi International University in Fairfield, Iowa**; the Students' International Meditation Society on more than a thousand campuses; the **TM-Sidhi programme** with its much-mocked "Yogic Flying"; the **Natural Law Party** (1992), which contested elections in dozens of countries; and the Global Country of World Peace (2000). Critics called it commercial and controlling; supporters pointed to millions of practitioners and a substantial body of scientific research into meditation that he helped spur.

## Vlodrop

From 1990 he directed the whole enterprise from **Vlodrop in the Netherlands**, increasingly by video and satellite. He died there on **5 February 2008**, around ninety years old, leaving an estimated \$300 million estate — and the single largest role in making meditation a mainstream Western practice. Whatever one makes of the showmanship, the world meditates more because he lived.

---

*Next in the series: A. C. Bhaktivedanta Swami Prabhupada, who arrived in New York at sixty-nine with seven dollars and built a global movement.*

*Sources: [Wikipedia: Maharishi Mahesh Yogi](https://en.wikipedia.org/wiki/Maharishi_Mahesh_Yogi).*`,
  },
  {
    title: "Swami Prabhupada: bhakti in a New York storefront",
    slug: "swami-prabhupada-iskcon-bhakti-west",
    desk: "yoga-spiritualism",
    hero: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Prabhupada_singing_%28Germany_1974%29.jpg",
    hero_caption: "A. C. Bhaktivedanta Swami Prabhupada in Germany, 1974. Image: Wikimedia Commons (CC BY 3.0).",
    excerpt: "Part 6 of The Masters Who Crossed the Ocean. He arrived in New York in 1965 at sixty-nine, with seven dollars and a trunk of his own books — and within a decade had founded a worldwide religion.",
    body_md: `*The Masters Who Crossed the Ocean — Part 6 of 12.*

He arrived in New York in 1965 with the equivalent of seven dollars, a trunk of his own translations, and a mission he had been given more than forty years earlier. He was sixty-nine, had suffered two heart attacks on the voyage over, and had no organisation, no money and no followers. Within a decade, A. C. Bhaktivedanta Swami Prabhupada had founded a global religious movement.

## The instruction

He was born **Abhay Charan De on 1 September 1896 in Calcutta**, into a family devoted to **Gaudiya Vaishnavism** — the ecstatic, devotional Krishna-worship of Chaitanya Mahaprabhu. In **1922 he met his guru, Bhaktisiddhanta Sarasvati**, who gave him a charge he would carry for the rest of his life: ["You are an educated young man. Why don't you take the message of Chaitanya Mahaprabhu and spread it in English?"](https://en.wikipedia.org/wiki/A._C._Bhaktivedanta_Swami_Prabhupada) For decades he balanced that calling against business and family, took the renounced order of *sannyasa* in 1959, and retreated to Vrindavan to translate the vast *Srimad-Bhagavatam* into English.

## The Jaladuta

Then, at sixty-nine, he acted. In **August 1965 he boarded the cargo ship _Jaladuta_** for a thirty-five-day crossing to America, suffering two heart attacks at sea, and landed in Boston with almost nothing but his books and his resolve.

## Matchless Gifts

In New York he turned a Lower East Side storefront — a curiosity shop called **"Matchless Gifts"** — into a temple. He taught the Bhagavad-gita and led the public chanting of the **Hare Krishna mantra**, asking initiates to follow strict vows: no meat, no intoxicants, no gambling, no illicit sex. In **July 1966 he incorporated the International Society for Krishna Consciousness (ISKCON)**. The following year he opened a temple in San Francisco's Haight-Ashbury, at the height of the hippie moment, and the famous **Mantra-Rock Dance** shared a bill with the Grateful Dead.

## A movement, and a book

Celebrity helped: **George Harrison** produced a Hare Krishna single that charted in Britain in 1969 and later donated an English manor that became a major temple. But the engine was Prabhupada himself — author of *Bhagavad-gita As It Is* and dozens of volumes, founder of **more than a hundred temples**, initiator of nearly five thousand disciples, circling the globe again and again in a single decade. He died on **14 November 1977 in Vrindavan**, at the temple he had built, having brought a devotional tradition from relative obscurity to global presence in one lifetime.

---

*Next in the series: Sri Aurobindo, the revolutionary who became a philosopher-yogi.*

*Sources: [Wikipedia: A. C. Bhaktivedanta Swami Prabhupada](https://en.wikipedia.org/wiki/A._C._Bhaktivedanta_Swami_Prabhupada).*`,
  },
  {
    title: "Sri Aurobindo: the revolutionary who became a yogi",
    slug: "sri-aurobindo-integral-yoga-pondicherry",
    desk: "yoga-spiritualism",
    hero: "https://upload.wikimedia.org/wikipedia/commons/7/71/Sri_aurobindo.jpg",
    hero_caption: "Sri Aurobindo. Image: Public domain, via Wikimedia Commons.",
    excerpt: "Part 7 of The Masters Who Crossed the Ocean. Raised English from boyhood, he came home a stranger, became a revolutionary the British jailed — and emerged from prison one of the most ambitious philosophers India produced.",
    body_md: `*The Masters Who Crossed the Ocean — Part 7 of 12.*

He is the master in this series who crossed the ocean the other way first. Sent to England as a small boy and raised almost entirely English, Sri Aurobindo came home a stranger to his own country — and became, in turn, a revolutionary, a fugitive, and the architect of one of the most ambitious spiritual philosophies India ever produced.

## An English boyhood

He was born **Aurobindo Ghose on 15 August 1872 in Calcutta**. His anglophile father [sent him to England in 1879](https://en.wikipedia.org/wiki/Sri_Aurobindo); he was schooled at St Paul's in London and read at **King's College, Cambridge**, even passing the Indian Civil Service examination — before deliberately failing the riding test to avoid serving the Raj he would soon fight. He returned to India in 1893, to service in the princely state of Baroda, having to relearn the country of his birth.

## The bomb case

Drawn into the freedom struggle after the 1905 partition of Bengal, Aurobindo became a leading nationalist voice and a clandestine organiser. In **1908 he was arrested in connection with a bombing and held in solitary confinement in Alipore Jail**; his trial ran a year, and he was **acquitted on 6 May 1909**. It was in that cell that the politician became a mystic: he later described profound spiritual experiences during his imprisonment that turned him decisively inward.

## Pondicherry

In **1910 he withdrew to Pondicherry**, then under French rule and beyond British reach, and left politics for ever. There he developed **Integral Yoga** — a philosophy that broke with the old idea of the world as illusion to be escaped. For Aurobindo, evolution was not finished: the goal was the **descent of a higher "Supermind"** to transform life on earth itself. He poured it into vast works — *The Life Divine* and the **24,000-line epic poem _Savitri_**.

## The Mother, and Auroville

His spiritual collaborator was **Mirra Alfassa**, the French-born mystic known as **"The Mother,"** around whom the **Sri Aurobindo Ashram** formed in 1926. He died on **5 December 1950** — some sixty thousand people came to see his body. In **1968 the Mother founded Auroville**, the experimental "city of human unity" near Pondicherry that still tries to embody his vision, and his thought reached the West through disciples and institutions like the California Institute of Integral Studies.

---

*Next in the series: Anandamayi Ma, the joy-permeated mother who reached the West through the most famous spiritual book of all.*

*Sources: [Wikipedia: Sri Aurobindo](https://en.wikipedia.org/wiki/Sri_Aurobindo).*`,
  },
  {
    title: "Anandamayi Ma: the joy-permeated mother",
    slug: "anandamayi-ma-joy-permeated-mother",
    desk: "yoga-spiritualism",
    hero: "https://upload.wikimedia.org/wikipedia/commons/9/9b/Anandamayi_Ma_1987_stamp_of_India.jpg",
    hero_caption: "Anandamayi Ma on a 1987 commemorative postage stamp of India. Image: India Post, Government Open Data License – India, via Wikimedia Commons.",
    excerpt: "Part 8 of The Masters Who Crossed the Ocean. She wrote no books, founded no method, and refused to be called a guru — yet she drew the century's great seekers to her, and reached the West through the pages of Autobiography of a Yogi.",
    body_md: `*The Masters Who Crossed the Ocean — Part 8 of 12.*

Every other figure in this series built something — an institution, a method, a book. Anandamayi Ma built nothing, and refused the title of guru altogether. Yet the "bliss-permeated mother" drew some of the twentieth century's great seekers to her feet, and reached the Western world through the most widely read spiritual book ever written.

## Nirmala Sundari

She was born **Nirmala Sundari on 30 April 1896** in Kheora, a village in what is now Bangladesh, into an orthodox Bengali Brahmin family, with [almost no formal schooling](https://en.wikipedia.org/wiki/Anandamayi_Ma). Married as a child to Ramani Mohan Chakrabarti — whom she renamed **Bholanath** — her marriage remained celibate, by the accounts of devotees, because her body would fall into death-like states whenever desire arose in her husband.

## The awakening

From around **1918** she entered spontaneous states of absorption, describing "an overflowing light of bliss" by day and night. On the full-moon night of **3 August 1922** she performed her own spiritual initiation — enacting intricate rituals she had never been taught — and devotees soon began to call her **Anandamayi Ma**, "the joy-permeated mother."

## The mother of all paths

She was a saint unlike the institution-builders around her. She **refused to give formal initiation and rejected the role of guru**, saying "all paths are my paths," and welcomed Hindus, Muslims, Christians and others alike. She referred to herself only as "this body" or "this little girl." Scholars, artists and political figures were drawn to her — among her devotees were **Kamala Nehru and Indira Gandhi**.

## The Western bridge

Her name travelled across the ocean inside someone else's book. **Paramahansa Yogananda** — the subject of Part 2 of this series — met her and devoted a chapter of *Autobiography of a Yogi* to "The Bengali 'Joy-Permeated Mother,'" recording her words: ["My consciousness has never associated itself with this temporary body."](https://en.wikipedia.org/wiki/Anandamayi_Ma) Through that single book, read by millions in the West, a woman who almost never left India became known across the world.

She died on **27 August 1982 in Dehradun**; her shrine stands at Kankhal, near the Ganges at Haridwar. Swami Sivananda — who appears next in this series — called her the finest spiritual flowering Indian soil had produced.

---

*Next in the series: Swami Sivananda of Rishikesh, the teacher whose students taught the world.*

*Sources: [Wikipedia: Anandamayi Ma](https://en.wikipedia.org/wiki/Anandamayi_Ma).*`,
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
console.log(`\n${ok}/${articles.length} published (Parts 5-8).`);
