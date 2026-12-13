import rawMenu from "@content/menu.json";
import type { MenuCategory, MenuData } from "@/types/domain";

export const CATEGORY_IMAGES: Record<string, string> = {
  soup: "/img/band-interior.jpg",
  salad: "/img/hero-dining.jpg",
  appetizer: "/img/accent-dessert.jpg",
  sandwich: "/img/story-chef.jpg",
  burger: "/img/story-chef.jpg",
  pasta: "/img/accent-dessert.jpg",
  pizza: "/img/accent-dessert.jpg",
  meat: "/img/hero-dining.jpg",
  chicken: "/img/story-chef.jpg",
  tea: "/img/coffee-cups.jpg",
  coffee: "/img/coffee-cups.jpg",
  juice: "/img/accent-dessert.jpg",
  cocktail: "/img/coffee-cups.jpg",
  smoothie: "/img/accent-dessert.jpg",
  frappe: "/img/coffee-cups.jpg",
  milkshake: "/img/coffee-cups.jpg",
  icecream: "/img/accent-dessert.jpg",
  dessert: "/img/accent-dessert.jpg",
  drinks: "/img/coffee-cups.jpg",
  shisha: "/img/band-interior.jpg",
};

const categories = rawMenu.categories as MenuCategory[];

export const MENU_DATA: MenuData = {
  source: rawMenu.source,
  capturedAt: rawMenu.capturedAt,
  currency: rawMenu.currency,
  priceDisplay: rawMenu.priceDisplay,
  note: rawMenu.note,
  categories,
  total: categories.reduce((sum, category) => sum + category.items.length, 0),
};

export function getCategoryImage(slug: string): string {
  return CATEGORY_IMAGES[slug] || "/img/hero-dining.jpg";
}
