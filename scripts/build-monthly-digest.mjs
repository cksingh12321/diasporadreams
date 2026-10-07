/**
 * build-monthly-digest.mjs — "The Monthly, Digest edition": a Medium-Daily-Digest-style
 * email for Diaspora Dreams. Masthead + "THIS MONTH'S HIGHLIGHTS" + a feed of story
 * cards (avatar byline, bold headline, dek, right thumbnail, ✦ read-time), hairline
 * dividers — in our brand (crimson/paper/serif). Email-safe: tables + inline styles,
 * images via absolute hosted URLs.
 *
 *   node scripts/build-monthly-digest.mjs
 * Writes newsletter-drafts/the-monthly-2026-10-digest.html
 */
import { createClient } from "@libsql/client";
import { writeFileSync } from "fs";

const db = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
async function run(sql, args) { for (let i=0;i<6;i++){try{return await db.execute({sql,args});}catch(e){if(i===5)throw e;await new Promise(r=>setTimeout(r,3000));}} }

const SEAL = "https://diasporadreams.com/brand/logo-seal.png";
const SITE = "https://diasporadreams.com";
const abs = (u) => (u && u.startsWith("http")) ? u : SITE + u;
const deskName = (d) => ({ "business":"Business","visas-law":"Visas & Law","politics":"Politics","culture":"Culture","heritage":"Heritage","education":"Education","young-diasporas":"Young Diasporas","opinion":"Opinion","yoga-spiritualism":"Yoga & Spirituality" }[d] || d);

// Curated September highlights (order = priority)
const slugs = [
  "diaspora-127-billion-fcnr-forex-rupee-2026",
  "h1b-layoff-scrutiny-executive-order-2026-indians",
  "h1b-alternatives-plan-b-indians-2026",
  "nila-vikhe-patil-indian-origin-sweden-riksdag-mp-2026",
  "shantanu-narayen-adobe-ceo-transition-2026",
  "oci-new-rules-2026-e-oci-digital-card-guide",
  "indian-origin-women-global-spotlight-history",
  "lunatic-line-indians-uganda-railway-east-africa-history",
];

const items = [];
for (const s of slugs) {
  const r = await run("SELECT title, slug, desk, excerpt, hero_image_url, body_md FROM articles WHERE slug=?", [s]);
  if (!r.rows.length) continue;
  const a = r.rows[0];
  const mins = Math.max(2, Math.round((a.body_md||"").split(/\s+/).length / 200));
  items.push({ title:a.title, url:`${SITE}/article/${a.slug}`, desk:deskName(a.desk), excerpt:a.excerpt, hero:abs(a.hero_image_url), mins });
}

const card = (it) => `
<tr><td style="padding:26px 0 24px 0;border-bottom:1px solid #e4ddd0;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>
    <td valign="top" style="padding-right:18px;">
      <table role="presentation" cellpadding="0" cellspacing="0"><tr>
        <td style="padding-right:9px;"><img src="${SEAL}" width="22" height="22" style="display:block;border-radius:50%;" alt=""></td>
        <td style="font-family:Georgia,serif;font-size:14px;color:#1a1a1a;">Diaspora Dreams Newsroom <span style="color:#6f665a;">in</span> <span style="color:#b03a2e;">${it.desk}</span></td>
      </tr></table>
      <a href="${it.url}" style="text-decoration:none;color:#1a1a1a;">
        <div style="font-family:Georgia,serif;font-weight:700;font-size:21px;line-height:1.28;margin:12px 0 6px 0;color:#1a1a1a;">${it.title}</div>
      </a>
      <div style="font-family:Georgia,serif;font-size:15px;line-height:1.45;color:#6f665a;">${it.excerpt}</div>
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#8a8073;margin-top:14px;">
        <span style="color:#b03a2e;">&#10022;</span>&nbsp; ${it.mins} min read &nbsp;&middot;&nbsp; <a href="${it.url}" style="color:#b03a2e;text-decoration:none;">Read &rarr;</a>
      </div>
    </td>
    <td valign="top" width="140" style="width:140px;">
      <a href="${it.url}"><img src="${it.hero}" width="140" height="108" style="display:block;width:140px;height:108px;object-fit:cover;border-radius:3px;" alt=""></a>
    </td>
  </tr></table>
</td></tr>`;

const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;padding:0;background:#efe9df;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#efe9df;"><tr><td align="center" style="padding:28px 14px;">
<table role="presentation" width="680" cellpadding="0" cellspacing="0" style="width:680px;max-width:680px;background:#fbf9f5;border-radius:6px;">
<tr><td style="padding:44px 54px 40px 54px;">

  <!-- kicker -->
  <table role="presentation" cellpadding="0" cellspacing="0"><tr>
    <td style="padding-right:11px;"><img src="${SEAL}" width="38" height="38" style="display:block;border-radius:50%;" alt=""></td>
    <td style="font-family:Georgia,serif;font-size:15px;line-height:1.35;color:#1a1a1a;">The Monthly &middot; <span style="color:#6f665a;">covering September 2026</span><br><a href="${SITE}" style="color:#b03a2e;text-decoration:none;">Read on the site &rarr;</a></td>
  </tr></table>

  <!-- masthead -->
  <div style="font-family:'Playfair Display',Georgia,serif;font-size:50px;line-height:1.05;letter-spacing:-.01em;color:#1a1a1a;margin:30px 0 0 0;"><b>Diaspora Dreams</b> <span style="font-weight:400;">Digest</span></div>
  <div style="border-bottom:2px solid #1a1a1a;margin-top:20px;"></div>

  <!-- highlights label -->
  <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:700;letter-spacing:.12em;color:#1a1a1a;margin:26px 0 2px 0;">THIS MONTH&#39;S HIGHLIGHTS</div>

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    ${items.map(card).join("")}
  </table>

  <!-- CTA button -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td align="center" style="padding:34px 0 10px 0;">
    <a href="${SITE}/downloads/oci-holders-2026-handbook.pdf" style="display:inline-block;background:#b03a2e;color:#fbf9f5;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:700;text-decoration:none;padding:15px 30px;border-radius:8px;">Download the free OCI Holder&#39;s 2026 Handbook</a>
  </td></tr></table>

  <div style="font-family:Georgia,serif;font-size:13px;line-height:1.5;color:#8a8073;text-align:center;margin-top:22px;">
    You&#39;re receiving The Monthly because you subscribed at diasporadreams.com. One email a month, no more.<br>Forward it to someone who&#39;d enjoy it.
  </div>

</td></tr></table>
</td></tr></table>
</body></html>`;

writeFileSync("newsletter-drafts/the-monthly-2026-10-digest.html", html);
console.log("✓ wrote newsletter-drafts/the-monthly-2026-10-digest.html (" + items.length + " cards)");
