import Link from "next/link";
import { SectionHeader } from "@/components/common/SectionHeader";
import { CategoryCards } from "@/components/sections/CategoryCards";
import { HeroIndustrial } from "@/components/sections/HeroIndustrial";
import { QualityHighlights } from "@/components/sections/QualityHighlights";
import { RfqProcess } from "@/components/sections/RfqProcess";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { ProductGrid } from "@/components/product/ProductGrid";
import { getCategories } from "@/lib/categories";
import { getFeaturedProducts } from "@/lib/products";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Automotive Filters & Wiper Blades for Aftermarket Distributors",
  description:
    "Source oil filters, fuel filters, air filters, cabin filters, and wiper blades with OE cross-reference matching, flexible packing, and RFQ support.",
});

export default function Home() {
  const categories = getCategories();
  const featured = getFeaturedProducts();

  return (
    <>
      <HeroIndustrial />
      <TrustStrip />
      <section className="industrial-shell py-16">
        <SectionHeader
          eyebrow="Product categories"
          title="Fast-moving ranges for aftermarket buyers"
          description="Start with one category or send a mixed OE list. Product pages are generated from CSV data so the site can scale without hardcoding."
        />
        <CategoryCards categories={categories} />
      </section>
      <section className="bg-white py-16">
        <div className="industrial-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader
            eyebrow="OE matching"
            title="Cross-reference workflow built for RFQ conversion"
            description="Buyers can send OE numbers, supplier part numbers, dimensions, or product photos. We confirm application, packing, MOQ, and FOB quotation before production."
          />
          <RfqProcess />
        </div>
      </section>
      <section className="industrial-shell py-16">
        <SectionHeader
          eyebrow="Quality and packing"
          title="Practical checks without inflated claims"
          description="The first version avoids fake certificates and fake case studies. It focuses on the sourcing details buyers actually need."
        />
        <QualityHighlights />
      </section>
      <section className="bg-white py-16">
        <div className="industrial-shell">
          <SectionHeader
            eyebrow="Featured sample data"
            title="Example products generated from CSV"
            description="These are sample records for structure and layout. Replace them with verified products before launch."
          />
          <ProductGrid products={featured} />
        </div>
      </section>
      <section className="bg-navy py-16 text-white">
        <div className="industrial-shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-semibold">Ready to quote an OE list?</h2>
            <p className="mt-3 max-w-2xl text-white/70">
              Send category, quantity, destination port, and packing preference.
              We usually reply within 24 hours on business days.
            </p>
          </div>
          <Link
            className="inline-flex rounded-md bg-accent-orange px-5 py-3 font-semibold text-white hover:bg-orange-600"
            href="/rfq"
          >
            Send RFQ
          </Link>
        </div>
      </section>
    </>
  );
}
