/**
 * Rewrite four migrated WordPress articles that had broken English into
 * clean, professional prose. Every fact, price, ingredient, URL, and quote
 * is preserved; only grammar, punctuation, structure, and clarity change.
 */
import { createClient } from "@libsql/client";

const db = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const updates = [
  {
    slug: "codeskin-elevates-skincare-game-with-launch-of-ultraclarifi-moisturizer",
    title: "CodeSkin launches the UltraClarifi Moisturizer for acne-prone skin",
    excerpt:
      "CodeSkin has added the UltraClarifi Moisturizer to its range — a science-led formula that pairs hydration with acne care, targeting acne-causing bacteria, redness, and excess oil.",
    body: `**Mumbai, 8 April 2026** — CodeSkin, the science-led skincare brand, has added a new product to its moisturiser range: the **UltraClarifi Moisturizer**. The formula is designed to hydrate the skin while addressing acne-prone and unbalanced skin — part of the brand's wider focus on clean, clinically grounded skincare.

## What's new

The UltraClarifi Moisturizer does more than hydrate. It works as an acne treatment that targets acne-causing bacteria, reduces redness, controls excess oil, supports the skin's healing, evens skin tone, and keeps the skin deeply hydrated.

## What it does

The UltraClarifi Moisturizer combines several active and botanical ingredients to relieve acne while maintaining overall skin health:

-   **Exfoliation & pore care:** Salicylic Acid and LHA gently exfoliate the skin and unclog pores without causing irritation.
-   **Oil control:** Zinc Ricinoleate, Sarcosine and Carnitine help regulate sebum production and reduce excess oil.
-   **Anti-bacterial action:** Silver Oxide works to eliminate acne-causing bacteria, prevent new breakouts, and support faster recovery.
-   **Botanical support:** A blend of Soybean, Houttuynia, Scutellaria, Neem, Rehmannia, Willow Bark, Phellodendron, and Lactobacillus Ferment helps control acne and calm inflammation.
-   **Pore refining & skin balance:** Sarcosine helps minimise the appearance of pores and regulate oil levels, while Maris Aqua (seawater) replenishes essential minerals and supports the skin barrier.
-   **Barrier repair:** A Barrier Repair Complex with Ceramides, Cholesterol, Phytosphingosine, and Sodium Lauroyl Lactylate helps rebuild and protect the skin's natural lipid barrier.
-   **Soothing & brightening:** Centella Asiatica, Scutellaria, and Phellodendron extracts help soothe redness, while Niacinamide, Grape Extract, Vitamin E, and Physalis Extract help reduce marks and improve overall skin tone.

The formulation is designed for daily use, supporting clearer, more balanced, and hydrated skin.

## Price and availability

**UltraClarifi Moisturizer** — 30 ml, ₹900. Available at:

-   [CodeSkin website](https://codeskin.in/collections/moisturizer/products/ultraclarifi-moisturizer)
-   [Amazon](https://bit.ly/3PVyFlf)
-   [Clinikally](https://bit.ly/4miDSzM)

A CodeSkin spokesperson said: *"Our focus has always been to create skincare that is simple, effective and backed by science. With the UltraClarifi Moisturizer, we continue that commitment by offering a solution that supports both hydration and acne care as part of everyday skincare."*

## About CodeSkin

CodeSkin formulates all its products in-house, drawing on more than 30 years of skincare expertise. The brand follows strict standards that exclude over 1,600 questionable ingredients, delivering clean, vegan-friendly, and skin-safe formulations.`,
  },

  {
    slug: "beyond-hydration-hyaluronic-7-serum-delivers-deep-plumpness-firmness-and-glass-like-glow",
    title:
      "Beyond hydration: CodeSkin's Hyaluronic 7+ Serum targets firmness and glow",
    excerpt:
      "CodeSkin has launched the Hyaluronic 7+ Serum, a hydration and anti-ageing treatment that uses seven molecular forms of hyaluronic acid to reach beyond surface moisture for firmer, plumper, brighter skin.",
    body: `**CodeSkin**, the science-driven skincare brand known for clean, effective formulations, has launched the **Hyaluronic 7+ Serum** — a hydration and anti-ageing treatment designed to deliver firmer, plumper, brighter skin while reaching beyond surface moisture.

Most hyaluronic acid serums sit on the skin's surface. The Hyaluronic 7+ Serum instead combines seven molecular forms of hyaluronic acid that penetrate multiple layers of skin, for deep, lasting moisture that leaves the skin smooth, soft, and luminous.

What sets the serum apart is its ingredient combination, which both refreshes and strengthens the skin over time. Artemisia capillaris helps prevent the skin's natural hyaluronic acid from degrading, while polyglutamic acid improves elasticity and moisture retention. The formula also contains 5% niacinamide to improve the complexion, along with Pro-Xylane and Tripeptide-85 to support firmness.

Haematococcus extract — a potent antioxidant rich in astaxanthin that supports collagen and helps counter the signs of ageing — is also part of the serum. Even the most sensitive skin types can benefit from the barrier-strengthening properties of Ceramide NP, Hydrogenated Lecithin, and Ectoin, which help prevent moisture loss and improve firmness.

The serum suits all skin types but works best on dull, dry, or ageing skin. Its fast absorption and lightweight texture make it suitable for everyday use, and it layers smoothly under makeup.

It also meets clean-beauty standards. The Hyaluronic 7+ Serum is fully vegan and cruelty-free, with no endocrine disruptors, neurotoxins, parabens, synthetic fragrances, formaldehyde releasers, or other harmful ingredients. CodeSkin's list of excluded ingredients goes beyond FDA and EU safety requirements.

![](https://kpxsemri9y0p3xxa.public.blob.vercel-storage.com/migrated/1779794488655-Hyaluronic-7_5-300x300.jpg)

## How to use

Apply a few drops to slightly damp skin after cleansing. Press and massage gently until absorbed. Use before other active serums such as vitamin C or retinol. During the day, follow with sunscreen; at night, follow with moisturiser.

## Key benefits

-   Multi-layer hydration using seven forms of hyaluronic acid
-   Improved elasticity and glass-like plumpness
-   Collagen support and visible firming
-   A more even, brighter skin tone
-   Stronger protection against pollutants and a reinforced skin barrier

## Price & availability

-   **MRP:** ₹1,250 (30 ml) / ₹500 (10 ml)
-   [CodeSkin website](https://bit.ly/4qix06L)
-   [Amazon India](https://bit.ly/3LEtW5G)
-   [Clinikally](https://bit.ly/4pBU1jU)

## About CodeSkin

CodeSkin formulates all its products in-house, drawing on more than 30 years of skincare expertise. The brand follows strict standards that exclude over 1,600 questionable ingredients, delivering clean, vegan-friendly, and skin-safe formulations.`,
  },

  {
    slug: "tv-show-of-ambassador-dr-deepak-vohra-inspires-birth-of-luv-my-india-indias-first-nationalist-lifestyle-movement",
    title:
      "How a TV appearance by Ambassador Deepak Vohra inspired 'Luv My India'",
    excerpt:
      "Luv My India, which bills itself as India's first nationalist lifestyle brand, traces its origin to a television appearance by Ambassador Dr. Deepak Vohra — who has since joined the venture as its Chief Mentor.",
    body: `Luv My India, which describes itself as India's first nationalist lifestyle brand, says its journey began with a television appearance by **Ambassador Dr. Deepak Vohra**. What started as a moment of inspiration has grown into an initiative that encourages Indians to express their patriotism in everyday life.

The brand was founded by communications professional **Vandana Sethhi**, who has more than 30 years of experience in marketing and advertising. Luv My India, she says, is more than a brand — it is a concept, a mission, and a shift in how patriotism is expressed and presented.

![](https://kpxsemri9y0p3xxa.public.blob.vercel-storage.com/migrated/1779794490452-luv-my-india-1-227x300.jpeg)

The turning point came when Sethhi watched Ambassador Vohra speak on national identity. Moved by his conviction and his dedication to India, she decided to act rather than take quiet pride in silence.

"I am truly proud of my country, but I had done nothing to express it," Sethhi said. "I was not only impressed by Ambassador Vohra's words — they encouraged me to take steps forward. I realised that loving your country is a responsibility, not just an emotion."

Sethhi reached out to Ambassador Vohra to share her concept for Luv My India. After what she describes as a productive exchange of ideas, Dr. Vohra agreed to serve as the initiative's Chief Mentor. The partnership advances a shared aim: bringing patriotism into everyday life rather than reserving it for special occasions.

An Indian Foreign Service officer of the 1973 batch, Ambassador Dr. Deepak Vohra served as India's Ambassador to several countries, including Poland, Lithuania, South Sudan, Armenia, and Sudan. His long diplomatic career significantly strengthened India's foreign relations and global presence.

Speaking about his association with Luv My India, Dr. Vohra said: *"I am not an Indian because I live in India. I am an Indian because India lives in me. When Vandana reached out and shared her vision, I immediately connected with the thought behind Luv My India. I feel deeply happy that one of the daughters of India has taken this initiative. True nationalism is not limited to special days — it must reflect in how we live, how we think, and how we carry ourselves every day. I am proud to be associated with this movement."*

Sethhi added: *"Listening to Ambassador Dr. Deepak Vohra speak about India with such conviction inspired me deeply. Having him as Chief Mentor is both a huge honour and a great responsibility. His voice, experience, passion and love for the nation add tremendous strength to this movement."*

Luv My India was founded on a simple question: why should patriotism be confined to Republic Day or Independence Day? The brand offers t-shirts, shirts, stoles, scarves, coats, and other premium lifestyle products on an Indian theme, blending tradition with modern design — an attempt to make patriotism a part of everyday life.

The brand does not merely sell goods, Sethhi says; it promotes pride, builds identity, and serves as a reminder that nationalism is a way of life rather than a passing feeling.

## About Luv My India

Luv My India describes itself as India's first nationalist lifestyle brand, offering apparel, accessories, and home essentials designed for everyday patriotism. Every product adheres to the Indian Flag Code and is identity-led rather than trend-led. Founded by Vandana Sethhi, the brand operates as a direct-to-consumer e-commerce platform. For more information, visit [luvmyindia.com](http://www.luvmyindia.com).`,
  },

  {
    slug: "smita-ghosh-indian-origin-lawyer-in-landmark-us-immigration-case",
    title: "Smita Ghosh: the Indian-origin lawyer in a landmark US citizenship case",
    excerpt:
      "Smita Ghosh, an Indian-origin appellate attorney at the Constitutional Accountability Center, has been part of the legal debate over birthright citizenship in the United States — a question with direct stakes for the Indian diaspora.",
    body: `## Who is Smita Ghosh?

Smita Ghosh is an Indian-origin attorney in the United States, known for her work in constitutional and immigration law. She serves as Senior Appellate Counsel at the **Constitutional Accountability Center**, where she focuses on cases that shape public policy and civil rights. Her work spans constitutional law, immigration policy, and civil rights litigation — and reflects the growing presence of Indian-origin professionals in the American legal system.

## The case

Ghosh has been associated with the legal arguments in the national debate over **birthright citizenship** — the principle, rooted in the Fourteenth Amendment, that children born on US soil are citizens. The outcome of that debate carries real stakes: it could redefine who qualifies for US citizenship, affect children born to immigrant families, and influence immigration policy for years to come.

![](https://kpxsemri9y0p3xxa.public.blob.vercel-storage.com/migrated/1779794477858-Panorama_of_United_States_Supreme_Court_Building_at_Dusk-300)

## Why it matters for the diaspora

For the Indian diaspora in the United States — one of the country's largest immigrant communities — the question is not abstract. Children of Indian immigrants, and families on H-1B and other temporary visas, are among those most directly affected by how birthright-citizenship rules are interpreted.

Ghosh's role is the kind that rarely makes headlines: appellate lawyering that shapes outcomes from behind the scenes. It is a reminder that the diaspora's influence on American institutions is measured not only in the figures who appear on stage, but also in the ones who write the briefs.`,
  },
];

for (const u of updates) {
  const r = await db.execute({
    sql: "UPDATE articles SET title = ?, excerpt = ?, body_md = ?, updated_at = CURRENT_TIMESTAMP WHERE slug = ? RETURNING slug",
    args: [u.title, u.excerpt, u.body, u.slug],
  });
  console.log(r.rows.length ? "✓ rewrote " + u.slug.slice(0, 50) : "✗ not found " + u.slug);
}
console.log("\nDone.");
