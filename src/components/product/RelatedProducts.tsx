import type { Product } from "@/types/product";
import { ProductGrid } from "@/components/product/ProductGrid";
import type { Locale } from "@/lib/i18n";

export function RelatedProducts({
  products,
  locale = "en",
}: {
  products: Product[];
  locale?: Locale;
}) {
  return <ProductGrid locale={locale} products={products} />;
}
