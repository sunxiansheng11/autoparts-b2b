import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProductSearch } from "@/components/product/ProductSearch";
import { RfqProcess } from "@/components/sections/RfqProcess";
import { getCategories, getCategory } from "@/lib/categories";
import { getPublishedProducts } from "@/lib/products";
import { createMetadata } from "@/lib/seo";

type Props = { params: Promise<{ category: string }> };

export function generateStaticParams() {
  return getCategories().map((category) => ({ category: category.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return createMetadata({
    title: category.name,
    description: category.hero,
    path: `/products/${category.slug}`,
  });
}

export default async function CategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const allProducts = getPublishedProducts();
  const categories = getCategories();

  return (
    <div className="industrial-shell py-12">
      <Breadcrumbs
        items={[
          { name: "Products", href: "/products" },
          { name: category.name, href: `/products/${category.slug}` },
        ]}
      />
      <div className="mt-8 rounded-lg bg-navy p-8 text-white md:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
          Category sourcing page
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">
          {category.name}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-white/75">
          {category.hero}
        </p>
      </div>
      <section className="grid gap-8 py-12 lg:grid-cols-[1fr_0.85fr]">
        <div className="prose prose-slate max-w-none">
          <h2 className="text-2xl font-semibold text-navy">
            B2B sourcing notes for {category.name.toLowerCase()}
          </h2>
          <p>
            {category.name} are listed for importers, aftermarket distributors,
            wholesalers, e-commerce sellers, and repair chain procurement teams
            that need a practical RFQ workflow instead of a retail checkout.
            Buyers can send OE numbers, supplier references, application lists,
            existing package photos, or dimensional checks. The sourcing process
            should confirm fitment, material, packing, MOQ, carton details,
            lead time, and FOB port before any price is treated as final.
          </p>
          <p>
            This category page is intentionally SEO friendly and buyer focused.
            It explains how the parts can be matched, how sample confirmation
            can work, and how neutral packing or custom packing can be planned
            for trial orders. Public prices are not shown because FOB price
            depends on quantity, OE confirmation, carton planning, and real
            supplier availability.
          </p>
          <p>
            For a first quotation, send your OE list, estimated order quantity,
            destination port, and packing requirement. If you are not sure about
            the exact number, product photos and measurements can help narrow
            the match. Mixed-SKU trial orders can be discussed when carton
            packing and MOQ are practical.
          </p>
        </div>
        <div className="rounded-lg border border-border bg-white p-6">
          <h2 className="text-xl font-semibold text-navy">Common applications</h2>
          <ul className="mt-4 grid gap-3 text-muted">
            {category.applications.map((item) => (
              <li className="border-l-2 border-accent-blue pl-3" key={item}>
                {item}
              </li>
            ))}
          </ul>
          <Link
            className="mt-6 inline-flex rounded-md bg-accent-orange px-4 py-3 font-semibold text-white"
            href="/rfq"
          >
            Send category RFQ
          </Link>
        </div>
      </section>
      <SectionHeader
        eyebrow="Product list"
        title={`${category.name} sample products`}
        description="Filter within this category or search by OE and cross-reference number."
      />
      <ProductSearch
        categories={categories}
        initialCategory={category.slug}
        products={allProducts}
      />
      <section className="mt-14">
        <SectionHeader
          eyebrow="RFQ process"
          title="How matching and quotation works"
        />
        <RfqProcess />
      </section>
      <section className="mt-14 grid gap-4 md:grid-cols-2">
        {category.faqs.map((faq) => (
          <div className="rounded-lg border border-border bg-white p-5" key={faq.question}>
            <h2 className="font-semibold text-navy">{faq.question}</h2>
            <p className="mt-2 text-sm leading-7 text-muted">{faq.answer}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
