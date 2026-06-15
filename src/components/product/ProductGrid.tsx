import type { Product } from "@/types/product";
import { EmptyState } from "@/components/common/EmptyState";
import { ProductCard } from "@/components/product/ProductCard";
import type { Locale } from "@/lib/i18n";

export function ProductGrid({
  products,
  locale = "en",
}: {
  products: Product[];
  locale?: Locale;
}) {
  if (!products.length) {
    return (
      <EmptyState
        message={
          locale === "zh" ? "暂时没有符合筛选条件的产品。" : "No products match this filter yet."
        }
      />
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard key={product.id} locale={locale} product={product} />
      ))}
    </div>
  );
}
