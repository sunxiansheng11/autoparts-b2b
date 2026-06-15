import type { Product } from "@/types/product";

function haystack(product: Product) {
  return [
    product.product_name,
    product.short_name,
    product.part_no,
    product.category,
    product.application,
    product.vehicle_make,
    product.vehicle_model,
    ...product.oe_numbers,
    ...product.cross_references,
    ...product.tags,
  ]
    .join(" ")
    .toLowerCase();
}

export function searchProducts(
  products: Product[],
  query: string,
  categorySlug = "all",
) {
  const q = query.trim().toLowerCase();
  return products.filter((product) => {
    const categoryMatch =
      categorySlug === "all" || product.category_slug === categorySlug;
    const textMatch = !q || haystack(product).includes(q);
    return categoryMatch && textMatch;
  });
}
