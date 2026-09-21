import { auth } from "@/lib/auth";
import { renderMarkdown } from "@/lib/markdown";
import { DESK_NAMES, type DeskSlug } from "@/lib/desks";

// Renders the CURRENT (unsaved) editor content as a focused article preview.
// The form POSTs its live fields here; nothing is written to the database, so
// the editor can preview before saving. Gated to signed-in admins.
const esc = (s: unknown) =>
  String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) return new Response("Unauthorized", { status: 401 });

  const form = await req.formData();
  const title = String(form.get("title") || "Untitled");
  const deskSlug = String(form.get("desk") || "");
  const deskName = DESK_NAMES[deskSlug as DeskSlug] || deskSlug;
  const hero = String(form.get("hero_image_url") || "");
  const heroCap = String(form.get("hero_caption") || "");
  const status = String(form.get("status") || "draft");
  const bodyHtml = renderMarkdown(String(form.get("body_md") || ""));

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Preview — ${esc(title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Source+Serif+4:ital,wght@0,400;0,600;1,400&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
  :root{--ink:#1a1a1a;--paper:#fbf9f5;--accent:#c62f20;--rule:#e3ddd1;}
  *{box-sizing:border-box;}
  body{margin:0;background:var(--paper);color:var(--ink);font-family:'Inter',sans-serif;}
  .banner{position:sticky;top:0;background:#fef3c7;border-bottom:1px solid #fcd34d;color:#92400e;font-size:13px;padding:9px 16px;text-align:center;font-weight:600;}
  .wrap{max-width:720px;margin:0 auto;padding:36px 20px 90px;}
  .eyebrow{font-size:.72rem;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);margin:0 0 12px;}
  h1.title{font-family:'Playfair Display',serif;font-weight:900;font-size:2.6rem;line-height:1.12;letter-spacing:-.01em;margin:0 0 18px;}
  .hero{width:100%;height:auto;display:block;border:1px solid var(--rule);background:#f1ece0;margin:18px 0 6px;}
  .hero-cap{font-family:'Inter',sans-serif;font-size:.85rem;color:#6b6b6b;margin:0 0 30px;}
  .body{font-family:'Source Serif 4',serif;font-size:18px;line-height:1.7;}
  .body h2{font-family:'Playfair Display',serif;font-weight:700;font-size:1.75rem;line-height:1.2;margin:2rem 0 .75rem;}
  .body h3{font-family:'Playfair Display',serif;font-weight:700;font-size:1.35rem;margin:1.5rem 0 .5rem;}
  .body p{margin:0 0 1.1rem;}
  .body a{color:var(--accent);text-decoration:underline;text-underline-offset:3px;}
  .body blockquote{border-left:3px solid var(--accent);padding:.25rem 0 .25rem 1rem;margin:1.5rem 0;font-style:italic;color:#444;}
  .body ul,.body ol{padding-left:1.5rem;margin:0 0 1.1rem;} .body ul{list-style:disc;} .body ol{list-style:decimal;} .body li{margin:.25rem 0;}
  .body img{display:block;max-width:100%;height:auto;margin:2rem auto;border:1px solid var(--rule);background:#f1ece0;}
  .body figure{margin:2rem 0;}
  .body figure img{margin:0 auto;}
  .body figcaption{font-family:'Inter',sans-serif;font-size:.85rem;color:#6b6b6b;text-align:center;margin-top:.5rem;}
  .body hr{border:0;border-top:1px solid var(--rule);margin:2rem 0;}
</style></head>
<body>
  <div class="banner">Unsaved preview · status: ${esc(status)} · reflects your current edits — nothing has been saved yet</div>
  <div class="wrap">
    ${deskName ? `<p class="eyebrow">${esc(deskName)}</p>` : ""}
    <h1 class="title">${esc(title)}</h1>
    ${hero ? `<img class="hero" src="${esc(hero)}" alt="">${heroCap ? `<p class="hero-cap">${esc(heroCap)}</p>` : ""}` : ""}
    <div class="body">${bodyHtml}</div>
  </div>
</body></html>`;

  return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
}
