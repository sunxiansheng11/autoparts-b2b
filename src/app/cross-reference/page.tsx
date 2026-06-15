import Link from "next/link";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProductSearch } from "@/components/product/ProductSearch";
import { RfqProcess } from "@/components/sections/RfqProcess";
import { getCategories } from "@/lib/categories";
import { getPublishedProducts } from "@/lib/products";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "OE Cross Reference Matching",
  description:
    "Send OE numbers, supplier part numbers, or product photos for automotive filter and wiper blade matching.",
  path: "/cross-reference",
});

export default function CrossReferencePage() {
  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="Cross reference"
        title="Send OE numbers, supplier references, or product photos"
        description="We will match suitable automotive filters and wiper blades for your market, then confirm MOQ, packing, lead time, and FOB quotation."
      />
      <div className="mb-12 rounded-lg border border-border bg-white p-6">
        <RfqProcess />
        <Link
          className="mt-6 inline-flex rounded-md bg-accent-orange px-5 py-3 font-semibold text-white hover:bg-orange-600"
          href="/contact"
        >
          Email your OE list
        </Link>
      </div>
      <ProductSearch
        categories={getCategories()}
        products={getPublishedProducts()}
      />
    </div>
  );
}
