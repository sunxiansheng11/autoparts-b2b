import { SectionHeader } from "@/components/common/SectionHeader";
import { ProductSearch } from "@/components/product/ProductSearch";
import { CategoryCards } from "@/components/sections/CategoryCards";
import { getCategories } from "@/lib/categories";
import { getPublishedProducts } from "@/lib/products";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Products",
  description:
    "Search sample automotive filters and wiper blades by category, OE number, part number, application, MOQ, and lead time.",
  path: "/products",
});

export default function ProductsPage() {
  const categories = getCategories();
  const products = getPublishedProducts();

  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="Products"
        title="Search automotive filters and wiper blades"
        description="Use the search box for OE numbers, part numbers, application keywords, or supplier references. Every product card is generated from local CSV data."
      />
      <CategoryCards categories={categories} />
      <div className="mt-12">
        <ProductSearch categories={categories} products={products} />
      </div>
    </div>
  );
}
