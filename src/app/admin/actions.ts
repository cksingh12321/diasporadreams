"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { auth, signIn, signOut } from "@/lib/auth";
import { run, db } from "@/lib/db";
import { renderMarkdown, stripMarkdown } from "@/lib/markdown";
import { toSlug } from "@/lib/slug";
import { isValidDesk } from "@/lib/desks";
import { isValidRegion } from "@/lib/regions";
import { absoluteUrl } from "@/lib/site";
import { pingIndexNow } from "@/lib/indexnow";
import { z } from "zod";

async function requireAuth() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");
}

async function exists(sql: string, args: (string | number)[]): Promise<boolean> {
  const rs = await db.execute({ sql, args });
  return rs.rows.length > 0;
}

async function uniqueSlugAsync(
  base: string,
  test: (slug: string) => Promise<boolean>
): Promise<string> {
  const root = toSlug(base) || "untitled";
  if (!(await test(root))) return root;
  let i = 2;
  while (await test(`${root}-${i}`)) i++;
  return `${root}-${i}`;
}

type ActionState = { error?: string };

export async function loginAction(_prev: ActionState | undefined, formData: FormData): Promise<ActionState> {
  const email = String(formData.get("email") || "");
  const password = String(formData.get("password") || "");
  try {
    await signIn("credentials", { email, password, redirectTo: "/admin" });
  } catch (e) {
    const msg = (e as Error)?.message || "";
    if (msg.includes("NEXT_REDIRECT")) throw e;
    return { error: "Invalid email or password" };
  }
  return {};
}

export async function logoutAction() {
  await signOut({ redirectTo: "/admin/login" });
}

const GalleryItemSchema = z.object({
  url: z.string().min(1),
  caption: z.string().optional().nullable(),
});

const ArticleSchema = z.object({
  id: z.coerce.number().optional(),
  title: z.string().min(1, "Title required").max(300),
  desk: z.string().refine(isValidDesk, "Invalid desk"),
  author_id: z.coerce.number().optional().nullable(),
  hero_image_url: z.string().optional().nullable(),
  hero_caption: z.string().optional().nullable(),
  excerpt: z.string().optional().nullable(),
  body_md: z.string().min(1, "Body required"),
  gallery_json: z.string().optional().nullable(),
  status: z.enum(["draft", "published"]),
  is_cover: z.coerce.number().default(0),
  is_in_conversation: z.coerce.number().default(0),
  is_sponsored: z.coerce.number().default(0),
  sponsor_name: z.string().max(200).optional().nullable(),
  sponsor_url: z.string().url().or(z.literal("")).optional().nullable(),
  is_brief: z.coerce.number().default(0),
  slug: z.string().optional(),
});

export async function saveArticle(_prev: ActionState | undefined, formData: FormData): Promise<ActionState> {
  await requireAuth();
  const raw = Object.fromEntries(formData.entries());
  raw.is_cover = formData.get("is_cover") ? "1" : "0";
  raw.is_in_conversation = formData.get("is_in_conversation") ? "1" : "0";
  raw.is_sponsored = formData.get("is_sponsored") ? "1" : "0";
  raw.is_brief = formData.get("is_brief") ? "1" : "0";

  const parsed = ArticleSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues.map((i) => i.message).join("; ") };
  }
  const data = parsed.data;

  const now = new Date().toISOString();
  const excerpt = data.excerpt?.trim() || stripMarkdown(data.body_md, 240);
  const bodyHtml = renderMarkdown(data.body_md);

  // Regions: a multi-value checkbox group (zero, one, or several). Read with
  // getAll (Object.fromEntries only keeps the last value), validate, store as JSON.
  const regionSlugs = formData.getAll("regions").map(String).filter(isValidRegion);
  const regionsJson = regionSlugs.length ? JSON.stringify(regionSlugs) : null;

  // Validate gallery_json
  let galleryJson: string | null = null;
  if (data.gallery_json && data.gallery_json.trim()) {
    try {
      const arr = JSON.parse(data.gallery_json);
      if (Array.isArray(arr)) {
        const items = arr
          .map((x) => GalleryItemSchema.safeParse(x))
          .filter((r) => r.success)
          .map((r) => (r as { success: true; data: { url: string; caption?: string | null } }).data);
        galleryJson = items.length ? JSON.stringify(items) : null;
      }
    } catch {
      galleryJson = null;
    }
  }

  // Slug of the saved row, captured from whichever branch runs, so we can
  // notify IndexNow with the final article URL after the write.
  let savedSlug = "";

  if (data.id) {
    const existing = (await db.execute({ sql: `SELECT slug FROM articles WHERE id = ?`, args: [data.id] }))
      .rows[0] as unknown as { slug: string } | undefined;
    if (!existing) return { error: "Article not found" };

    const slug =
      data.slug && data.slug !== existing.slug
        ? await uniqueSlugAsync(data.slug, (s) =>
            exists(`SELECT 1 FROM articles WHERE slug = ? AND id != ?`, [s, data.id!])
          )
        : existing.slug;
    savedSlug = slug;

    await run(
      `UPDATE articles SET
        title=?, slug=?, desk=?, author_id=?, hero_image_url=?, hero_caption=?,
        excerpt=?, body_md=?, body_html=?, gallery_json=?, regions=?,
        is_sponsored=?, sponsor_name=?, sponsor_url=?, is_brief=?,
        status=?, is_cover=?, is_in_conversation=?,
        cover_at = CASE WHEN ? = 1 AND is_cover = 0 THEN ? ELSE cover_at END,
        published_at = CASE WHEN ? = 'published' AND published_at IS NULL THEN ? ELSE published_at END,
        updated_at=?
       WHERE id=?`,
      [
        data.title, slug, data.desk, data.author_id || null,
        data.hero_image_url || null, data.hero_caption || null,
        excerpt, data.body_md, bodyHtml, galleryJson, regionsJson,
        data.is_sponsored, data.is_sponsored ? (data.sponsor_name || null) : null, data.is_sponsored ? (data.sponsor_url || null) : null, data.is_brief,
        data.status, data.is_cover, data.is_in_conversation,
        data.is_cover, now,
        data.status, now, now, data.id,
      ]
    );

    if (data.is_cover) {
      await run(`UPDATE articles SET is_cover = 0 WHERE id != ?`, [data.id]);
    }
  } else {
    const baseSlug = data.slug || data.title;
    const slug = await uniqueSlugAsync(baseSlug, (s) =>
      exists(`SELECT 1 FROM articles WHERE slug = ?`, [s])
    );
    savedSlug = slug;
    const result = await run(
      `INSERT INTO articles (title, slug, desk, author_id, hero_image_url, hero_caption, excerpt, body_md, body_html, gallery_json, regions, is_sponsored, sponsor_name, sponsor_url, is_brief, status, is_cover, is_in_conversation, cover_at, published_at, created_at, updated_at)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`,
      [
        data.title, slug, data.desk, data.author_id || null,
        data.hero_image_url || null, data.hero_caption || null,
        excerpt, data.body_md, bodyHtml, galleryJson, regionsJson,
        data.is_sponsored, data.is_sponsored ? (data.sponsor_name || null) : null, data.is_sponsored ? (data.sponsor_url || null) : null, data.is_brief,
        data.status, data.is_cover, data.is_in_conversation, data.is_cover ? now : null,
        data.status === "published" ? now : null, now, now,
      ]
    );
    if (data.is_cover) {
      const newId = Number(result.lastInsertRowid);
      await run(`UPDATE articles SET is_cover = 0 WHERE id != ?`, [newId]);
    }
  }

  // Public pages are now ISR-cached, so purge the whole public route tree
  // (root layout) on publish/edit — the new or changed article then appears
  // immediately in the homepage, its own page, and every desk/series/region
  // listing, instead of waiting for the time-based revalidation window.
  revalidatePath("/", "layout");
  revalidatePath("/admin/articles");

  // Notify IndexNow (→ Bing → ChatGPT Search / Copilot) the moment a piece
  // goes live, so it gets recrawled in hours. Only fires for published rows;
  // the helper itself no-ops off production. Never blocks the redirect.
  if (data.status === "published" && savedSlug) {
    try {
      await pingIndexNow([absoluteUrl(`/article/${savedSlug}`), absoluteUrl("/")]);
    } catch {
      /* IndexNow is best-effort — a failure must never break publishing */
    }
  }

  redirect("/admin/articles");
}

export async function deleteArticle(formData: FormData) {
  await requireAuth();
  const id = Number(formData.get("id"));
  if (!id) return;
  await run(`DELETE FROM articles WHERE id = ?`, [id]);
  revalidatePath("/", "layout");
  revalidatePath("/admin/articles");
  redirect("/admin/articles");
}

const AuthorSchema = z.object({
  id: z.coerce.number().optional(),
  name: z.string().min(1).max(200),
  bio: z.string().optional().nullable(),
  photo_url: z.string().optional().nullable(),
  slug: z.string().optional(),
});

export async function saveAuthor(_prev: ActionState | undefined, formData: FormData): Promise<ActionState> {
  await requireAuth();
  const parsed = AuthorSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: parsed.error.issues.map((i) => i.message).join("; ") };
  }
  const data = parsed.data;
  if (data.id) {
    const existing = (await db.execute({ sql: `SELECT slug FROM authors WHERE id = ?`, args: [data.id] }))
      .rows[0] as unknown as { slug: string } | undefined;
    if (!existing) return { error: "Author not found" };
    const slug =
      data.slug && data.slug !== existing.slug
        ? await uniqueSlugAsync(data.slug, (s) =>
            exists(`SELECT 1 FROM authors WHERE slug = ? AND id != ?`, [s, data.id!])
          )
        : existing.slug;
    await run(`UPDATE authors SET name=?, slug=?, bio=?, photo_url=? WHERE id=?`, [
      data.name, slug, data.bio || null, data.photo_url || null, data.id,
    ]);
  } else {
    const slug = await uniqueSlugAsync(data.slug || data.name, (s) =>
      exists(`SELECT 1 FROM authors WHERE slug = ?`, [s])
    );
    await run(`INSERT INTO authors (name, slug, bio, photo_url) VALUES (?,?,?,?)`, [
      data.name, slug, data.bio || null, data.photo_url || null,
    ]);
  }
  revalidatePath("/admin/authors");
  redirect("/admin/authors");
}

export async function deleteAuthor(formData: FormData) {
  await requireAuth();
  const id = Number(formData.get("id"));
  if (!id) return;
  await run(`DELETE FROM authors WHERE id = ?`, [id]);
  revalidatePath("/admin/authors");
  redirect("/admin/authors");
}

const HofSchema = z.object({
  id: z.coerce.number().optional(),
  name: z.string().min(1).max(200),
  honorific: z.string().optional().nullable(),
  country: z.string().optional().nullable(),
  bio: z.string().optional().nullable(),
  photo_url: z.string().optional().nullable(),
  display_order: z.coerce.number().default(0),
  slug: z.string().optional(),
  category: z.string().optional().nullable(),
  cohort_year: z
    .union([z.string(), z.number()])
    .optional()
    .nullable()
    .transform((v) => (v === "" || v == null ? null : Number(v))),
  field: z.string().optional().nullable(),
  citation: z.string().optional().nullable(),
  birth_year: z
    .union([z.string(), z.number()])
    .optional()
    .nullable()
    .transform((v) => (v === "" || v == null ? null : Number(v))),
  death_year: z
    .union([z.string(), z.number()])
    .optional()
    .nullable()
    .transform((v) => (v === "" || v == null ? null : Number(v))),
  is_posthumous: z
    .union([z.literal("on"), z.literal("off"), z.undefined()])
    .optional()
    .transform((v) => (v === "on" ? 1 : 0)),
  related_article_slugs: z.string().optional().nullable(),
});

export async function saveHallOfFame(_prev: ActionState | undefined, formData: FormData): Promise<ActionState> {
  await requireAuth();
  const parsed = HofSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return { error: parsed.error.issues.map((i) => i.message).join("; ") };
  }
  const data = parsed.data;
  if (data.id) {
    const existing = (await db.execute({ sql: `SELECT slug FROM hall_of_fame WHERE id = ?`, args: [data.id] }))
      .rows[0] as unknown as { slug: string } | undefined;
    if (!existing) return { error: "Inductee not found" };
    const slug =
      data.slug && data.slug !== existing.slug
        ? await uniqueSlugAsync(data.slug, (s) =>
            exists(`SELECT 1 FROM hall_of_fame WHERE slug = ? AND id != ?`, [s, data.id!])
          )
        : existing.slug;
    await run(
      `UPDATE hall_of_fame SET
         name=?, slug=?, honorific=?, country=?, bio=?, photo_url=?, display_order=?,
         category=?, cohort_year=?, is_posthumous=?, citation=?, field=?,
         birth_year=?, death_year=?, related_article_slugs=?
       WHERE id=?`,
      [
        data.name, slug, data.honorific || null, data.country || null,
        data.bio || null, data.photo_url || null, data.display_order,
        data.category || null, data.cohort_year, data.is_posthumous,
        data.citation || null, data.field || null,
        data.birth_year, data.death_year,
        data.related_article_slugs || null,
        data.id,
      ]
    );
  } else {
    const slug = await uniqueSlugAsync(data.slug || data.name, (s) =>
      exists(`SELECT 1 FROM hall_of_fame WHERE slug = ?`, [s])
    );
    await run(
      `INSERT INTO hall_of_fame
         (name, slug, honorific, country, bio, photo_url, display_order,
          category, cohort_year, is_posthumous, citation, field,
          birth_year, death_year, related_article_slugs)
       VALUES (?,?,?,?,?,?,?, ?,?,?,?,?, ?,?,?)`,
      [
        data.name, slug, data.honorific || null, data.country || null,
        data.bio || null, data.photo_url || null, data.display_order,
        data.category || null, data.cohort_year, data.is_posthumous,
        data.citation || null, data.field || null,
        data.birth_year, data.death_year,
        data.related_article_slugs || null,
      ]
    );
  }
  revalidatePath("/hall-of-fame");
  revalidatePath("/admin/hall-of-fame");
  redirect("/admin/hall-of-fame");
}

export async function deleteHallOfFame(formData: FormData) {
  await requireAuth();
  const id = Number(formData.get("id"));
  if (!id) return;
  await run(`DELETE FROM hall_of_fame WHERE id = ?`, [id]);
  revalidatePath("/hall-of-fame");
  revalidatePath("/admin/hall-of-fame");
  redirect("/admin/hall-of-fame");
}
