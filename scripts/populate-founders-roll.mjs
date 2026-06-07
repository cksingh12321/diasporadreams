/**
 * Populate the Founders' Roll with the inaugural 20 figures.
 *
 * Each entry has:
 *   - a real, verified Wikimedia Commons portrait photograph (CC or PD)
 *   - a 130–200 word humane citation drafted in the publication's voice
 *   - chronology, field, country, posthumous flag
 *
 * The Founders' Roll is the public-record archive of figures whose
 * recognition is already universal. It is NOT the Hall of Fame — that
 * begins separately, with the Class of 2026, in the under-recognised
 * categories. The Roll's job is to acknowledge what everyone already
 * knows so the Hall of Fame can do the work everyone else missed.
 *
 * Photos use the Wikimedia Special:FilePath redirect, which returns the
 * canonical CDN URL for a given filename. If any specific file moves
 * or is renamed, the script can be re-run after updating that entry —
 * INSERT … ON CONFLICT(slug) DO UPDATE keeps the operation idempotent.
 */
import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

/** Build a Wikimedia Commons Special:FilePath URL. */
const wm = (filename, width = 900) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(filename)}?width=${width}`;

/**
 * Order of display: politics & public service → tech & business →
 * science & academia → arts & letters → space → long-tail diaspora.
 * Roughly chronological within each grouping, with the most-known
 * contemporary figures first.
 */
const FOUNDERS_ROLL = [
  // ---------- Politics & public service ----------
  {
    name: "Kamala Harris",
    slug: "kamala-harris",
    honorific: null,
    field: "Politician, lawyer",
    country: "United States",
    photo: "Kamala Harris Vice Presidential Portrait.jpg",
    birth_year: 1964,
    death_year: null,
    is_posthumous: 0,
    citation:
      "The first woman, the first Black American, and the first person of South Asian descent to serve as Vice President of the United States. Daughter of Shyamala Gopalan, a Tamil-Indian breast-cancer researcher, and Donald Harris, a Jamaican economist — Kamala Harris grew up between Oakland and Berkeley with the political consciousness of two parents who met as graduate students in the Bay Area civil-rights movement. Howard University, UC Hastings law, then San Francisco's District Attorney, California's Attorney General, the United States Senate, and on 20 January 2021 the Vice Presidency itself. Her single Senate term, her four years as Vice President, and her 2024 presidential candidacy each compressed enough history into themselves to register as the moment the Indian-American political ascent stopped being prospective and became actual. The diaspora's politics — and its self-image — moved forward inside one career.",
  },
  {
    name: "Rishi Sunak",
    slug: "rishi-sunak",
    honorific: "The Rt Hon",
    field: "Politician",
    country: "United Kingdom",
    photo: "Official Portrait of Prime Minister Rishi Sunak (cropped 3).jpg",
    birth_year: 1980,
    death_year: null,
    is_posthumous: 0,
    citation:
      "Britain's first British-Indian Prime Minister, and the first Hindu to hold the office. Born in Southampton in 1980 to East-African-Indian parents — his father a GP, his mother a pharmacist — Sunak read PPE at Oxford, took an MBA at Stanford as a Fulbright Scholar, then moved through Goldman Sachs and the hedge-fund industry before entering Parliament for Richmond (Yorks) in 2015. Chancellor of the Exchequer through the pandemic, Prime Minister from October 2022 to July 2024. The diasporic significance of his elevation outran its political contents: a brown man, son of Punjabi Hindus, who lit a Diwali diya at 10 Downing Street and was sworn in on the Bhagavad Gita. The premiership itself was short and electorally disappointing. The fact that Britain made it happen at all was the historical event.",
  },
  {
    name: "Dadabhai Naoroji",
    slug: "dadabhai-naoroji",
    honorific: null,
    field: "Politician, economist, social reformer",
    country: "United Kingdom",
    photo: "Dadabhai Naoroji.jpg",
    birth_year: 1825,
    death_year: 1917,
    is_posthumous: 1,
    citation:
      "The first Asian Member of Parliament in Britain — and the figure who, more than any other, transmitted the moral argument against British rule in India back into the Westminster system that ruled it. Elected for Finsbury Central in 1892 by five votes, after a campaign in which Lord Salisbury publicly described him as a man who could not represent an English constituency on grounds of race. Naoroji disproved that opinion with three years in the Commons. His earlier economic work — the drain theory, the calculation that India was being annually relieved of a transferable surplus by the imperial system — became, in the next generation, the intellectual foundation of the nationalist movement. The first Indian in a Western legislature. The first Indian to make Western audiences look at imperial economics through Indian eyes. Both at once. The grandfather of the diaspora's political voice.",
  },
  {
    name: "Cheddi Jagan",
    slug: "cheddi-jagan",
    honorific: "Dr",
    field: "Politician, dentist",
    country: "Guyana",
    photo: "Cheddi Jagan in 1961.jpg",
    birth_year: 1918,
    death_year: 1997,
    is_posthumous: 1,
    citation:
      "Son of indentured-labour Indo-Guyanese, dentist trained in Chicago, and the first popularly-elected head of government in British Guiana — toppled by an Anglo-American intervention in 1953 that read his Marxism as a Cold War threat. Spent the next thirty-nine years in opposition, in jail, in dignified persistence. Won the 1992 election cleanly, became President of an independent Guyana, and died in office in 1997 having outlasted nearly every functionary who had once removed him. The single most consequential political figure produced by the Indo-Caribbean diaspora. The case study in what a Cold War did to a Girmitiya-descended democrat. The reason the Indo-Guyanese in Toronto and Queens know the precise weight of the words 'before' and 'after.'",
  },
  {
    name: "Sir Anerood Jugnauth",
    slug: "anerood-jugnauth",
    honorific: "Sir",
    field: "Statesman, lawyer",
    country: "Mauritius",
    photo: "Portrait of Sir Anerood Jugnauth (cropped).jpg",
    birth_year: 1930,
    death_year: 2021,
    is_posthumous: 1,
    citation:
      "Six terms as Prime Minister of Mauritius, two terms as President. The single most consequential architect of what the island became after independence — a constitutional democracy, a financial-services economy, a country that climbed from sugarcane-dependence to one of Africa's highest per-capita incomes inside a generation. Grandson of an indentured labourer who had crossed the kala pani from Bihar in the late nineteenth century, Jugnauth read for the Bar at Lincoln's Inn, returned home in 1954, and spent the next sixty-seven years building. The Mauritian Indo-Mauritian community he led carries the Girmitiya story forward; the country he helped construct is the most successful long-running experiment in what an Indo-diaspora-majority polity can look like when it works. Died on 3 June 2021. The Mauritian state holds an annual day of remembrance.",
  },

  // ---------- Tech & business ----------
  {
    name: "Sundar Pichai",
    slug: "sundar-pichai",
    honorific: null,
    field: "CEO, Alphabet/Google",
    country: "United States",
    photo: "Sundar Pichai (cropped).jpg",
    birth_year: 1972,
    death_year: null,
    is_posthumous: 0,
    citation:
      "Chief executive of Alphabet Inc and Google — and the easiest of the diaspora's contemporary household names to underestimate. Born in Madurai in 1972, the son of an electrical engineer and a stenographer, raised in a two-room flat without a telephone until he was twelve. IIT Kharagpur, then Stanford, then Wharton, then McKinsey, then in 2004 an interview at Google for a product-management role on a small initiative called the Toolbar. He has run the company, in one form or another, since 2015. Under his tenure Google has navigated the smartphone transition, the Android empire, the regulatory turn against Big Tech, and the AI restructuring. He is publicly the unspectacular one — soft-voiced, measured, unflashy. That is partly the point. He is the diaspora's quiet maximum.",
  },
  {
    name: "Satya Nadella",
    slug: "satya-nadella",
    honorific: null,
    field: "CEO, Microsoft",
    country: "United States",
    photo: "Satya Nadella.jpg",
    birth_year: 1967,
    death_year: null,
    is_posthumous: 0,
    citation:
      "The chief executive who made Microsoft a trillion-dollar company by stopping it from being the company it had been. When Satya Nadella took over in February 2014 the firm was a fading desktop-monopoly story. A decade later it sits at the centre of the cloud-and-AI economy. The pivot has been studied to within an inch of its life by every business school in the world; the man at its centre remains low-key, observably kind in a way the technology industry does not reward, and — in his memoir *Hit Refresh* — surprisingly forthcoming about a difficult parental experience that reshaped his managerial philosophy. Born in Hyderabad, schooled at Hyderabad Public School and Manipal, postgraduate at Wisconsin-Milwaukee, MBA at Chicago Booth. Carries his Carnatic-music training and his cricket lineage into a corner office on Microsoft's Redmond campus without the slightest theatre.",
  },
  {
    name: "Indra Nooyi",
    slug: "indra-nooyi",
    honorific: null,
    field: "Former CEO, PepsiCo",
    country: "United States",
    photo: "Indra Nooyi - World Economic Forum Annual Meeting Davos 2008.jpg",
    birth_year: 1955,
    death_year: null,
    is_posthumous: 0,
    citation:
      "The first woman of Indian origin to run a Fortune 50 company — and one of the very few CEOs in any country to have used the office to argue, in print and in shareholder meetings, that a global food and beverage company has obligations to its consumers' health that exceed its quarterly numbers. Born in Madras in 1955, Madras Christian College, IIM Calcutta, Yale School of Management. Took over PepsiCo in 2006. Led it through the Great Recession, the global pivot to healthier products, the acquisition spree that built its hydration and nutrition portfolios. Retired in 2018 as one of the most-quoted business voices on the work-life realities that women, and South Asian women, navigate in American corporate life. *My Life in Full* — her 2021 memoir — is, in places, plain about the costs.",
  },
  {
    name: "Lakshmi Mittal",
    slug: "lakshmi-mittal",
    honorific: null,
    field: "Steel magnate, ArcelorMittal",
    country: "United Kingdom",
    photo: "Lakshmi Mittal 2007.jpg",
    birth_year: 1950,
    death_year: null,
    is_posthumous: 0,
    citation:
      "The steel man. Born into a Marwari family in Sadulpur, Rajasthan, in 1950, Lakshmi Niwas Mittal turned a single mill in Indonesia in the mid-1970s into the world's largest steel producer through three decades of acquisitions across Trinidad, Mexico, Kazakhstan, the United States, and finally, in 2006, the audacious hostile takeover of Europe's Arcelor that created ArcelorMittal. Has lived in London since the 1990s. Built the most expensive house in Britain on Kensington Palace Gardens. Commissioned Anish Kapoor's ArcelorMittal Orbit for the 2012 London Olympic Park. The diaspora's case study in pure industrial scale — and a particular Indian instinct for the global resource economy that the LSE-trained consultants kept missing the seriousness of.",
  },

  // ---------- Science & academia ----------
  {
    name: "Amartya Sen",
    slug: "amartya-sen",
    honorific: "Prof",
    field: "Economist, philosopher",
    country: "United Kingdom / United States",
    photo: "Amartya Sen NIH.jpg",
    birth_year: 1933,
    death_year: null,
    is_posthumous: 0,
    citation:
      "The Nobel Memorial Prize in Economic Sciences, 1998 — for work on social-choice theory, welfare economics, and the moral foundations of how societies measure their own well-being. Behind that citation sits a six-decade project: that famines are caused by entitlements, not by absent food; that development is not a matter of incomes alone but of what people can actually do and become; that the choice between equality and growth is a false binary, and that economics without philosophy is a discipline that has lost its argument with itself. Born in Santiniketan in 1933 (and christened, by Rabindranath Tagore, with the name 'Amartya'). Presidency College, Trinity College Cambridge, then chairs at Delhi, the LSE, Oxford, Harvard. *Development as Freedom* and *The Idea of Justice* remain in print on every serious reading list. The diaspora's most cited public intellectual, by some distance.",
  },
  {
    name: "Subrahmanyan Chandrasekhar",
    slug: "subrahmanyan-chandrasekhar",
    honorific: "Dr",
    field: "Astrophysicist",
    country: "United States",
    photo: "Chandrasekhar.gif",
    birth_year: 1910,
    death_year: 1995,
    is_posthumous: 1,
    citation:
      "Nobel Prize in Physics, 1983 — for theoretical work on the structure and evolution of stars, including the calculation, made in 1930 on a steamer between Madras and Southampton at the age of nineteen, of the maximum mass a white dwarf can reach before collapse. The 'Chandrasekhar limit' is one of the foundational numbers in modern astrophysics, and the calculation it followed reshaped how scientists thought about stellar death, neutron stars, and eventually black holes. The University of Chicago, where Chandra spent his career from 1937 until his death in 1995, is the centre of gravity for half a century of American theoretical astrophysics for that reason. NASA's Chandra X-ray Observatory bears his name. So does the next generation of Indian-origin physicists who grew up reading him.",
  },
  {
    name: "Har Gobind Khorana",
    slug: "har-gobind-khorana",
    honorific: "Dr",
    field: "Biochemist",
    country: "United States",
    photo: "Har Gobind Khorana nih.jpg",
    birth_year: 1922,
    death_year: 2011,
    is_posthumous: 1,
    citation:
      "Nobel Prize in Physiology or Medicine, 1968 — shared with Marshall Nirenberg and Robert Holley for breaking the genetic code, showing how the four-letter sequence in DNA translates into the amino acids that build every protein in every cell. The youngest of five children, born in 1922 in Raipur, a village of about 100 people in pre-Partition Punjab. His father was a patwari, the village clerk; the family was the only literate one for some distance. From there to Punjab University, then Liverpool, then Cambridge, then the British Columbia Research Council, then Wisconsin, then MIT, then the Nobel. Khorana's biological work continued through to the synthesis of the first artificial gene. The diaspora's most consequential laboratory career — and a near-perfect refutation of the idea that the village-school child cannot get to Stockholm.",
  },
  {
    name: "Sir Venkatraman Ramakrishnan",
    slug: "venkatraman-ramakrishnan",
    honorific: "Sir",
    field: "Structural biologist",
    country: "United Kingdom",
    photo: "Nobel Laureate Venkatraman Ramakrishnan in 2010-cropped.jpg",
    birth_year: 1952,
    death_year: null,
    is_posthumous: 0,
    citation:
      "Nobel Prize in Chemistry, 2009 — shared with Thomas Steitz and Ada Yonath for mapping the atomic structure of the ribosome, the cellular machinery that builds every protein in every living thing. Born in Chidambaram, Tamil Nadu, in 1952. Maharaja Sayajirao University in Baroda for the physics degree he started with, Ohio for the doctorate, then the wander into biology that defined the rest of his life — Yale, Brookhaven, Utah, and from 1999 the MRC Laboratory of Molecular Biology in Cambridge, where the ribosome work was completed. President of the Royal Society 2015–2020. His 2018 memoir *Gene Machine* is one of the most honest scientist's accounts of how an actual Nobel-Prize-winning research programme actually feels from inside, and it does not pretend the route was clean.",
  },

  // ---------- Arts & letters ----------
  {
    name: "Sir Salman Rushdie",
    slug: "salman-rushdie",
    honorific: "Sir",
    field: "Novelist",
    country: "United Kingdom / United States",
    photo: "Salman Rushdie 2011 Shankbone.JPG",
    birth_year: 1947,
    death_year: null,
    is_posthumous: 0,
    citation:
      "*Midnight's Children*, 1981, Booker Prize, then in 1993 the Booker of Bookers. *The Satanic Verses*, 1988, fatwa, the decade of police protection, the assassination attempt that nearly killed him in upstate New York in August 2022. The single most consequential novelist the Indian diaspora has produced — and an artist whose work made it impossible to think about Bombay in English without thinking through his sentences. Born in Bombay in 1947, the year of Partition, into a Kashmiri-Muslim family. Rugby, then King's College Cambridge, then advertising, then in 1975 the first novel. Has lived in London and, since the late 1990s, New York. Knighted in 2007 — a knighthood Iran formally protested. The fatwa was lifted in name in 1998 and never lifted in practice. His persistence at the desk is, by now, its own moral fact.",
  },
  {
    name: "Sir V. S. Naipaul",
    slug: "v-s-naipaul",
    honorific: "Sir",
    field: "Novelist, essayist",
    country: "United Kingdom",
    photo: "V.S. Naipaul.jpg",
    birth_year: 1932,
    death_year: 2018,
    is_posthumous: 1,
    citation:
      "Nobel Prize in Literature, 2001. *A House for Mr Biswas* (1961), *In a Free State* (Booker, 1971), *A Bend in the River*, *The Enigma of Arrival*, the long non-fiction sequence on India and the Islamic world. The first major writer of the Indo-Caribbean diaspora — grandson of an indentured labourer transported from Uttar Pradesh to Trinidad in the 1880s — and one of the most divisive literary intellectuals of the late twentieth century. Naipaul wrote with a precision that drew blood; he held opinions that many readers found difficult to forgive. Both facts have to be acknowledged together, and his inclusion here is not endorsement of every position he took. He is on the Roll because no honest map of the diaspora's letters can exclude him. The Trinidad of his Hanuman House sentences is, for many descendant readers, where the diaspora's English-language voice first lived in print.",
  },
  {
    name: "Jhumpa Lahiri",
    slug: "jhumpa-lahiri",
    honorific: null,
    field: "Novelist, short-story writer",
    country: "United States / Italy",
    photo: "Jhumpa Lahiri at Mantova Festival.jpg",
    birth_year: 1967,
    death_year: null,
    is_posthumous: 0,
    citation:
      "*Interpreter of Maladies* (1999) won the Pulitzer Prize for Fiction in 2000, the first Indian-American to take the award. *The Namesake* (2003), *Unaccustomed Earth* (2008), *The Lowland* (2013): three decades of stories about the first and second generations of Bengali-American life, told in a registered English so unflashily controlled that a generation of MFA students learned, from her sentences, what restraint can do. Then, beginning around 2012, a project that few American novelists at her stature would attempt — moving to Rome, learning Italian, and writing first essays then a novel in the new language. *In altre parole* and *Dove mi trovo* are, by any reading, an act of voluntary literary exile. Princeton, where she runs the creative-writing programme, is now her American home. She continues to publish in two languages.",
  },
  {
    name: "Mira Nair",
    slug: "mira-nair",
    honorific: null,
    field: "Filmmaker",
    country: "United States / India",
    photo: "Mira Nair 2008.jpg",
    birth_year: 1957,
    death_year: null,
    is_posthumous: 0,
    citation:
      "*Salaam Bombay!* (1988), Camera d'Or at Cannes and Academy Award nomination for Best Foreign Language Film. *Mississippi Masala* (1991), *Monsoon Wedding* (2001, Golden Lion at Venice), *The Namesake* (2006), *Queen of Katwe* (2016), *A Suitable Boy* (2020). The filmmaker who, more than any other, took the Indian diaspora's specifically diasporic stories — the in-between-ness, the Punjabi-Ugandan-American crossings, the cosmopolitan Delhi weddings — and made them legible to an international audience without sanding off the specific. Born in Bhubaneswar in 1957, Delhi University and then Harvard. Has lived between New York, Delhi and Kampala; runs Maisha Film Lab in Uganda for young East African filmmakers. The case for her presence here is not contestable.",
  },
  {
    name: "Sir Anish Kapoor",
    slug: "anish-kapoor",
    honorific: "Sir",
    field: "Sculptor",
    country: "United Kingdom",
    photo: "Anish Kapoor 2010.jpg",
    birth_year: 1954,
    death_year: null,
    is_posthumous: 0,
    citation:
      "*Cloud Gate* in Chicago's Millennium Park — the mirrored bean that has eaten the city's selfie-image since 2006 — is only the most photographed of Anish Kapoor's works. The Turner Prize in 1991, the Tate Modern Turbine Hall commission in 2002, the Venice Biennale British representation in 1990, the ArcelorMittal Orbit at the London Olympic Park in 2012. Born in Bombay in 1954 to an Iraqi-Jewish mother and a Punjabi-Hindu father, schooled at the Doon, then in the early 1970s the move to London that defined the rest of his life — Hornsey, then Chelsea, then a half-century of pigment, void, and the politics of public sculpture. The contestation around his commercial control of certain pigments (the famous Vantablack arrangement) and his political positions have produced friction; the work itself remains, by any honest measure, among the most influential sculptural output of the past forty years.",
  },

  // ---------- Space ----------
  {
    name: "Kalpana Chawla",
    slug: "kalpana-chawla",
    honorific: "Dr",
    field: "Astronaut, aerospace engineer",
    country: "United States",
    photo: "Kalpana Chawla, NASA photo portrait in orange suit.jpg",
    birth_year: 1962,
    death_year: 2003,
    is_posthumous: 1,
    citation:
      "The first Indian-origin woman to fly in space. Born in Karnal, Haryana, in 1962; degrees from Punjab Engineering College, the University of Texas at Arlington, the University of Colorado Boulder. Selected by NASA in 1994. First flew on STS-87 in 1997. On her second mission, STS-107 in February 2003, the Space Shuttle Columbia disintegrated on re-entry over Texas, killing the seven-member crew. She was forty. The schools, scholarships, satellites and streets named for her since are not the point. The point — the part that matters when you talk to a Karnal girl in 2026 who wants to be an engineer — is that the route from a Haryana classroom to the orbital flight deck has, since Kalpana Chawla, been a route that exists.",
  },
  {
    name: "Capt Sunita Williams",
    slug: "sunita-williams",
    honorific: "Capt",
    field: "Astronaut, US Navy",
    country: "United States",
    photo: "Sunita Williams.jpg",
    birth_year: 1965,
    death_year: null,
    is_posthumous: 0,
    citation:
      "United States Navy captain. NASA astronaut. Veteran of three space missions, including the troubled 2024–25 Boeing Starliner test flight that left her and Barry Wilmore on the International Space Station for nine months when the spacecraft was found unsafe to return them on. She has logged more than three hundred days in space across her career and, until 2017, held the record for the longest single spaceflight by a woman. Daughter of Deepak Pandya, a Gujarati neuroanatomist who emigrated to Boston in the 1950s, and Ursuline Bonnie Pandya. United States Naval Academy 1987, then military helicopter pilot, then NASA selection in 1998. Indian by lineage, American by passport, a sea-and-sky person by formation. The diaspora's space career, the working version of it, in one biography.",
  },
];

const NOW = Date.now();

let inserted = 0;
let updated = 0;

for (let i = 0; i < FOUNDERS_ROLL.length; i++) {
  const f = FOUNDERS_ROLL[i];
  const photoUrl = wm(f.photo);
  const displayOrder = i + 1;
  // Stagger inducted_at very slightly so chronological queries are deterministic
  const ts = new Date(NOW - i * 60_000).toISOString();
  try {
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
    console.log(`✓ ${f.name}`);
  } catch (e) {
    console.error(`✗ FAILED: ${f.name}`);
    console.error(e);
    process.exit(1);
  }
}

console.log(`\nDone. ${inserted} new, ${updated} updated. ${FOUNDERS_ROLL.length} total in the Founders' Roll.`);
console.log(`See: https://diasporadream.com/hall-of-fame/founders-roll`);
