import { loadEnvConfig } from "@next/env";
import { neon } from "@neondatabase/serverless";
import { readFile } from "node:fs/promises";

loadEnvConfig(process.cwd());

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("Set DATABASE_URL in the local environment before seeding.");
}

const sql = neon(databaseUrl);
const menu = JSON.parse(await readFile(new URL("../content/menu.json", import.meta.url), "utf8"));

for (const [categoryIndex, category] of menu.categories.entries()) {
  const savedCategories = await sql`
    INSERT INTO menu_categories (slug, name_ar, name_en, sort_order)
    VALUES (${category.slug}, ${category.nameAr}, ${category.nameEn}, ${categoryIndex})
    ON CONFLICT (slug) DO UPDATE SET
      name_ar = EXCLUDED.name_ar,
      name_en = EXCLUDED.name_en,
      sort_order = EXCLUDED.sort_order,
      updated_at = now()
    RETURNING id
  `;
  const categoryId = savedCategories[0]?.id;
  if (typeof categoryId !== "string") {
    throw new Error(`Could not save menu category "${category.slug}".`);
  }

  for (const [itemIndex, item] of category.items.entries()) {
    const sourceKey = `${category.slug}:${item.nameEn.trim().toLowerCase()}`;
    await sql`
      INSERT INTO menu_items (
        category_id, source_key, name_ar, name_en, price, sort_order
      )
      VALUES (
        ${categoryId}, ${sourceKey}, ${item.nameAr}, ${item.nameEn},
        ${item.price}, ${itemIndex}
      )
      ON CONFLICT (source_key) DO UPDATE SET
        category_id = EXCLUDED.category_id,
        name_ar = EXCLUDED.name_ar,
        name_en = EXCLUDED.name_en,
        price = EXCLUDED.price,
        sort_order = EXCLUDED.sort_order,
        updated_at = now()
    `;
  }
}

console.log(
  `Seeded ${menu.categories.length} categories and ${menu.categories.reduce((total, category) => total + category.items.length, 0)} menu items.`
);
