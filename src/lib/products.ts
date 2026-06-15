import fs from "node:fs";
import path from "node:path";
import { parse } from "csv-parse/sync";
import type { Product, ProductRow, ProductStatus } from "@/types/product";

const productsPath = path.join(process.cwd(), "src/data/products.csv");
const validStatuses = new Set<ProductStatus>(["draft", "published", "hidden"]);

function splitList(value: string | undefined) {
  return (value || "")
    .split("|")
    .map((item) => item.trim())
    .filter(Boolean);
}

function normalizeProduct(row: ProductRow): Product {
  return {
    ...row,
    status: validStatuses.has(row.status as ProductStatus)
      ? (row.status as ProductStatus)
      : "draft",
    featured: row.featured === "true",
    sort_order: Number(row.sort_order || 0),
    oe_numbers: splitList(row.oe_numbers),
    cross_references: splitList(row.cross_references),
    images: splitList(row.images),
    tags: splitList(row.tags),
  };
}

export function getAllProducts(): Product[] {
  const csv = fs.readFileSync(productsPath, "utf8");
  const rows = parse(csv, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  }) as ProductRow[];

  return rows.map(normalizeProduct).sort((a, b) => a.sort_order - b.sort_order);
}

export function getPublishedProducts() {
  return getAllProducts().filter((product) => product.status === "published");
}

export function getFeaturedProducts(limit = 6) {
  return getPublishedProducts()
    .filter((product) => product.featured)
    .slice(0, limit);
}

export function getFeaturedCategoryProducts() {
  const categoryOrder = [
    "oil-filters",
    "fuel-filters",
    "air-filters",
    "cabin-filters",
    "wiper-blades",
  ];
  const publishedProducts = getPublishedProducts();

  return categoryOrder
    .map((categorySlug) =>
      publishedProducts.find(
        (product) => product.category_slug === categorySlug && product.featured,
      ) ||
      publishedProducts.find((product) => product.category_slug === categorySlug),
    )
    .filter((product): product is Product => Boolean(product));
}

export function getProductsByCategory(categorySlug: string) {
  return getPublishedProducts().filter(
    (product) => product.category_slug === categorySlug,
  );
}

export function getProduct(categorySlug: string, slug: string) {
  return getPublishedProducts().find(
    (product) => product.category_slug === categorySlug && product.slug === slug,
  );
}

export function getRelatedProducts(product: Product, limit = 3) {
  return getProductsByCategory(product.category_slug)
    .filter((item) => item.slug !== product.slug)
    .slice(0, limit);
}

export { splitList };
