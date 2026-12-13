import type { MenuCategory, MenuItem, SiteSettings } from "@/types/domain";
import { getDatabase } from "@/lib/neon/database";
import { hasOwnerAuthConfig } from "@/lib/neon/owner-auth";
import { hasRateLimitConfig } from "@/lib/neon/rate-limit";
import { hasObjectStorageConfig } from "@/lib/neon/storage";

type SettingsRow = {
  translations: unknown;
  media: unknown;
  deposit_amount: string | number | null;
  collect_payer_phone: boolean;
  require_transfer_proof: boolean;
  receiving_number: string;
  accepted_transfer_methods: unknown;
  address_ar: string;
  address_en: string;
  map_url: string;
  booking_enabled: boolean;
  available_times: unknown;
  max_party_size: number | null;
};

type MenuRow = {
  category_id: string;
  slug: string;
  category_name_ar: string;
  category_name_en: string;
  category_image_url: string;
  category_sort_order: number;
  category_published: boolean;
  item_id: string | null;
  source_key: string | null;
  item_name_ar: string | null;
  item_name_en: string | null;
  description_ar: string | null;
  description_en: string | null;
  price: string | number | null;
  item_image_url: string | null;
  item_available: boolean | null;
  item_published: boolean | null;
  item_sort_order: number | null;
};

function objectValue(value: unknown): Record<string, unknown> {
  if (typeof value === "string") {
    const parsed: unknown = JSON.parse(value);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as Record<string, unknown>;
    }
    throw new Error("CMS JSON value must be an object.");
  }
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return {};
}

function stringArray(value: unknown): string[] {
  const parsed = typeof value === "string" ? JSON.parse(value) : value;
  if (!Array.isArray(parsed)) return [];
  return parsed.filter((item): item is string => typeof item === "string");
}

export async function getPublicContent(isOwner: boolean) {
  const sql = getDatabase();
  const [settingsRows, menuRows] = await Promise.all([
    sql`SELECT * FROM site_settings WHERE id = 'global' LIMIT 1`,
    sql`
      SELECT
        c.id AS category_id,
        c.slug,
        c.name_ar AS category_name_ar,
        c.name_en AS category_name_en,
        c.image_url AS category_image_url,
        c.sort_order AS category_sort_order,
        c.is_published AS category_published,
        i.id AS item_id,
        i.source_key,
        i.name_ar AS item_name_ar,
        i.name_en AS item_name_en,
        i.description_ar,
        i.description_en,
        i.price,
        i.image_url AS item_image_url,
        i.is_available AS item_available,
        i.is_published AS item_published,
        i.sort_order AS item_sort_order
      FROM menu_categories c
      LEFT JOIN menu_items i
        ON i.category_id = c.id
        AND (${isOwner} OR i.is_published)
      WHERE (${isOwner} OR c.is_published)
      ORDER BY c.sort_order, i.sort_order
    `,
  ]);

  const row = settingsRows[0] as SettingsRow | undefined;
  const settings: SiteSettings = row
    ? {
        items: {},
        site: {},
        deposit: row.deposit_amount === null ? "" : String(row.deposit_amount),
        reservationOptions: {
          payerPhone: row.collect_payer_phone,
          transferProof: row.require_transfer_proof,
          bookingEnabled: row.booking_enabled,
          availableTimes: stringArray(row.available_times),
          maxPartySize: row.max_party_size,
        },
        translations: objectValue(row.translations) as SiteSettings["translations"],
        media: objectValue(row.media) as Record<string, string>,
        receivingNumber: row.receiving_number,
        acceptedTransferMethods: stringArray(row.accepted_transfer_methods),
        business: {
          addressAr: row.address_ar,
          addressEn: row.address_en,
          mapUrl: row.map_url,
        },
      }
    : {
        items: {},
        site: {},
        deposit: "",
        reservationOptions: {
          payerPhone: true,
          transferProof: true,
          bookingEnabled: false,
          availableTimes: [],
          maxPartySize: null,
        },
        translations: { ar: {}, en: {} },
        media: {},
        receivingNumber: "",
        acceptedTransferMethods: [],
        business: { addressAr: "", addressEn: "", mapUrl: "" },
      };

  const categoriesById = new Map<string, MenuCategory>();
  for (const rawRow of menuRows) {
    const menuRow = rawRow as MenuRow;
    let category = categoriesById.get(menuRow.category_id);
    if (!category) {
      category = {
        id: menuRow.category_id,
        slug: menuRow.slug,
        nameAr: menuRow.category_name_ar,
        nameEn: menuRow.category_name_en,
        imageUrl: menuRow.category_image_url || "",
        sortOrder: Number(menuRow.category_sort_order),
        published: menuRow.category_published,
        items: [],
      };
      categoriesById.set(menuRow.category_id, category);
    }

    if (!menuRow.item_id) continue;
    const item: MenuItem = {
      id: menuRow.item_id,
      sourceKey: menuRow.source_key || undefined,
      categorySlug: menuRow.slug,
      nameAr: menuRow.item_name_ar || "",
      nameEn: menuRow.item_name_en || "",
      descriptionAr: menuRow.description_ar || "",
      descriptionEn: menuRow.description_en || "",
      price: Number(menuRow.price),
      imageUrl: menuRow.item_image_url || "",
      available: Boolean(menuRow.item_available),
      published: Boolean(menuRow.item_published),
      sortOrder: Number(menuRow.item_sort_order),
    };
    category.items.push(item);
  }

  if (isOwner) {
    return { settings, menuCategories: Array.from(categoriesById.values()) };
  }

  const reservationOptions = settings.reservationOptions;
  const canAcceptReservations =
    reservationOptions?.bookingEnabled === true &&
    Number.isFinite(Number(settings.deposit)) &&
    Number(settings.deposit) > 0 &&
    Boolean(settings.receivingNumber?.trim()) &&
    (settings.acceptedTransferMethods?.length ?? 0) > 0 &&
    (reservationOptions.availableTimes?.length ?? 0) > 0 &&
    Number.isInteger(Number(reservationOptions.maxPartySize)) &&
    Number(reservationOptions.maxPartySize) > 0 &&
    hasOwnerAuthConfig() &&
    hasRateLimitConfig() &&
    (!reservationOptions.transferProof || hasObjectStorageConfig());

  if (!canAcceptReservations) {
    settings.deposit = "";
    settings.receivingNumber = "";
    settings.acceptedTransferMethods = [];
    settings.reservationOptions = {
      payerPhone: settings.reservationOptions?.payerPhone ?? true,
      transferProof: settings.reservationOptions?.transferProof ?? true,
      bookingEnabled: false,
      availableTimes: [],
      maxPartySize: null,
    };
  }

  return { settings, menuCategories: Array.from(categoriesById.values()) };
}
