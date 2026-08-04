# The Monthly — Beehiiv presentation kit & setup

Everything needed to make *The Monthly* look like a real publication in Beehiiv instead of plain text. Do the **one-time setup** once; then each issue is masthead + hero + paste.

---

## Brand tokens (Diaspora Dreams)
- **Accent / crimson:** `#b03a2e`
- **Paper (background):** `#fbf9f5`
- **Ink (text):** `#1a1a1a`
- **Rule (hairlines):** `#e4ddd0`
- **Heading font:** a serif — **Playfair Display** or **Lora** (matches the wordmark)
- **Body font:** **PT Serif** (warm) or **Inter** (clean)

## The asset kit (in this repo, and copied to ~/Downloads for upload)
- `public/brand/newsletter/masthead-reusable.png` — dateless header, reuse every month.
- `public/brand/newsletter/masthead-2026-08.png` — dated variant (Aug 2026).
- `public/brand/newsletter/hero-2026-08.jpg` — this issue's lead image (Kanishka).
- Source logo: `public/brand/logo-masthead.png`.

---

## ONE-TIME setup in Beehiiv (Settings → Design / Email)
1. **Colours:** set the accent/link colour to `#b03a2e`; background `#fbf9f5`; text `#1a1a1a`.
2. **Fonts:** Headings → Playfair Display (or Lora); Body → PT Serif (or Inter).
3. **Logo:** upload `public/brand/logo-seal.png` as the publication logo (header/footer chrome).
4. **Footer:** confirm the address + social + Unsubscribe block (your saved "New template" already has it).
5. **Save this as a Template** ("The Monthly") so every issue starts styled — see block order below.

## PER-ISSUE block order (top → bottom)
1. **Image block** → upload the month's masthead (`masthead-reusable.png`, or the dated one).
2. **Text line**, centred, small, muted: the issue date — e.g. *"August 2026 · covering July"*. (Only needed if using the dateless masthead.)
3. **Image block** → the issue **hero** (`hero-YYYY-MM.jpg`).
4. **The Letter** → **Heading** block, then a **Divider**, then the essay.
5. **The five-minute Brief** → Heading + Divider, then the items (bold lead phrase + link).
6. **Deadline Watch** → Heading + Divider, then the dated list.
7. **P.S.** paragraph.
8. **Button** block (accent colour) → the OCI Handbook.
9. Footer (from the template).

> The difference from "ordinary": sections are **Heading + Divider blocks**, not bold text; there's a **masthead** and a **hero image**; links and the button use the **crimson accent**.

---

## Fixing the ALREADY-SENT August issue (web version only)
The email to the 14 subscribers is sent and cannot be restyled. But the **web post is still editable**, and editing it does **not** re-send the email — it only updates the shareable link `…beehiiv.com/p/the-two-faces-of-the-diaspora-dream`.
1. Posts → open the post → **Edit** (web).
2. Add the **masthead** image block at the very top, then the **hero** below it.
3. Turn the three section lines into **Heading** blocks + **Dividers**.
4. Save/Update. (No re-send happens; only the web version changes.)

## Monthly workflow going forward
Each month, the newsroom (this project) produces: the **dated masthead** (or reuse the dateless one), the **issue hero**, and the **paste-ready body** already structured for these blocks. You then: upload 2 images, paste the body, confirm subject + preview, send a **test**, and **Send**. That's it.

## Verify after sending (habit)
Open the post's **Overview** and confirm **Delivered = <subscriber count>** before calling it done — the same "verify the output" check we use on the drafts.
