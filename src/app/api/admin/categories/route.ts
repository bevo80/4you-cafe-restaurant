import { getDatabase } from "@/lib/neon/database";
import { jsonError } from "@/lib/neon/http";
import { requireOwner, requireSameOrigin } from "@/lib/neon/owner";
import { categorySchema } from "@/lib/neon/schemas";

export async function POST(request: Request) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;

  const owner = await requireOwner(request);
  if (owner.response) return owner.response;

  const parsed = categorySchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message || "Category is invalid." },
      { status: 400 }
    );
  }

  const category = parsed.data;
  try {
    const saved = category.id
      ? await getDatabase()`
          UPDATE menu_categories
          SET slug = ${category.slug}, name_ar = ${category.name_ar},
              name_en = ${category.name_en}, image_url = ${category.image_url},
              sort_order = ${category.sort_order}, is_published = ${category.is_published},
              updated_at = now()
          WHERE id = ${category.id}
          RETURNING id
        `
      : await getDatabase()`
          INSERT INTO menu_categories
            (slug, name_ar, name_en, image_url, sort_order, is_published)
          VALUES
            (${category.slug}, ${category.name_ar}, ${category.name_en},
             ${category.image_url}, ${category.sort_order}, ${category.is_published})
          RETURNING id
        `;

    if (saved.length === 0) {
      return Response.json({ error: "Category not found." }, { status: 404 });
    }
    return Response.json({ id: String(saved[0].id) });
  } catch (error) {
    return jsonError(error, "Could not save category.");
  }
}
