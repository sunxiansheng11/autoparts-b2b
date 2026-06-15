import categories from "@/data/categories.json";
import type { Category } from "@/types/product";

export function getCategories(): Category[] {
  return categories as Category[];
}

export function getCategory(slug: string) {
  return getCategories().find((category) => category.slug === slug);
}
