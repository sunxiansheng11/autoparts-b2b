"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { Category, Product } from "@/types/product";
import { searchProducts } from "@/lib/product-search";
import { ProductGrid } from "@/components/product/ProductGrid";
import { categoryName, type Locale } from "@/lib/i18n";

function uniqueProductsByCategory(products: Product[]) {
  const seen = new Set<string>();
  return products.filter((product) => {
    if (seen.has(product.category_slug)) return false;
    seen.add(product.category_slug);
    return true;
  });
}

export function ProductSearch({
  products,
  categories,
  initialCategory = "all",
  locale = "en",
}: {
  products: Product[];
  categories: Category[];
  initialCategory?: string;
  locale?: Locale;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(initialCategory);
  const results = useMemo(
    () => searchProducts(products, query, category),
    [products, query, category],
  );
  const categoryResults = useMemo(() => uniqueProductsByCategory(results), [results]);

  return (
    <div>
      <div className="mb-8 grid gap-3 rounded-lg border border-border bg-white p-4 md:grid-cols-[1fr_260px]">
        <label className="relative block">
          <span className="sr-only">
            {locale === "zh" ? "搜索产品" : "Search products"}
          </span>
          <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
          <input
            className="h-12 w-full rounded-md border border-border bg-background pl-10 pr-3 text-base"
            onChange={(event) => setQuery(event.target.value)}
            placeholder={
              locale === "zh"
                ? "搜索 OE 号、零件号、车型应用..."
                : "Search OE number, part number, application..."
            }
            value={query}
          />
        </label>
        <label>
          <span className="sr-only">
            {locale === "zh" ? "筛选分类" : "Filter category"}
          </span>
          <select
            className="h-12 w-full rounded-md border border-border bg-background px-3 text-base"
            onChange={(event) => setCategory(event.target.value)}
            value={category}
          >
            <option value="all">
              {locale === "zh" ? "全部分类" : "All categories"}
            </option>
            {categories.map((item) => (
              <option key={item.slug} value={item.slug}>
                {categoryName(item.slug, item.name, locale)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="mb-4 text-sm text-muted">
        {locale === "zh" ? `匹配到 ${categoryResults.length} 个产品` : `${categoryResults.length} matching items`}
      </p>
      <ProductGrid locale={locale} products={categoryResults} />
    </div>
  );
}
