import { getDatabase } from "@/lib/neon/database";
import { jsonError } from "@/lib/neon/http";
import { requireOwner, requireSameOrigin } from "@/lib/neon/owner";
import { itemSchema } from "@/lib/neon/schemas";

export async function POST(request: Request) {
  const originError = requireSameOrigin(request);
  if (originError) return originError;

  const owner = await requireOwner(request);
  if (owner.response) return owner.response;

  const parsed = itemSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return Response.json(
      { error: parsed.error.issues[0]?.message || "Menu item is invalid." },
      { status: 400 }
    );
  }

  const item = parsed.data;
  try {
    const saved = item.id
      ? await getDatabase()`
          UPDATE menu_items
          SET category_id = ${item.category_id}, name_ar = ${item.name_ar},
              name_en = ${item.name_en}, description_ar = ${item.description_ar},
              description_en = ${item.description_en}, price = ${item.price},
              image_url = ${item.image_url}, sort_order = ${item.sort_order},
              is_available = ${item.is_available}, is_published = ${item.is_published},
              updated_at = now()
          WHERE id = ${item.id}
          RETURNING id
        `
      : await getDatabase()`
          INSERT INTO menu_items (
            category_id, name_ar, name_en, description_ar, description_en,
            price, image_url, sort_order, is_available, is_published
          )
          VALUES (
            ${item.category_id}, ${item.name_ar}, ${item.name_en},
            ${item.description_ar}, ${item.description_en}, ${item.price},
            ${item.image_url}, ${item.sort_order}, ${item.is_available},
            ${item.is_published}
          )
          RETURNING id
        `;

    if (saved.length === 0) {
      return Response.json({ error: "Menu item not found." }, { status: 404 });
    }
    return Response.json({ id: String(saved[0].id) });
  } catch (error) {
    return jsonError(error, "Could not save menu item.");
  }
}
