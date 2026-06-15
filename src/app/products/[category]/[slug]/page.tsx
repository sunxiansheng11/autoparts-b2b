import Image from "next/image";
import { notFound } from "next/navigation";
import { Badge } from "@/components/common/Badge";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { JsonLd } from "@/components/common/JsonLd";
import { SectionHeader } from "@/components/common/SectionHeader";
import { StickyRfqPanel } from "@/components/common/StickyRfqPanel";
import { CrossReferenceTable } from "@/components/product/CrossReferenceTable";
import { ProductSpecTable } from "@/components/product/ProductSpecTable";
import { RelatedProducts } from "@/components/product/RelatedProducts";
import {
  getProduct,
  getPublishedProducts,
  getRelatedProducts,
} from "@/lib/products";
import { breadcrumbSchema, productSchema } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";
import { assetPath } from "@/lib/site";

type Props = { params: Promise<{ category: string; slug: string }> };

export function generateStaticParams() {
  return getPublishedProducts().map((product) => ({
    category: product.category_slug,
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { category, slug } = await params;
  const product = getProduct(category, slug);
  if (!product) return {};
  return createMetadata({
    title: product.seo_title,
    description: product.seo_description,
    path: `/products/${product.category_slug}/${product.slug}`,
    image: product.image_main,
  });
}

export default async function ProductDetailPage({ params }: Props) {
  const { category, slug } = await params;
  const product = getProduct(category, slug);
  if (!product) notFound();

  const related = getRelatedProducts(product);
  const breadcrumbs = [
    { name: "Products", path: "/products" },
    { name: product.category, path: `/products/${product.category_slug}` },
    {
      name: product.product_name,
      path: `/products/${product.category_slug}/${product.slug}`,
    },
  ];

  return (
    <div className="industrial-shell py-12">
      <JsonLd data={[productSchema(product), breadcrumbSchema(breadcrumbs)]} />
      <Breadcrumbs
        items={breadcrumbs.slice(0, 2).map((item) => ({
          name: item.name,
          href: item.path,
        }))}
      />
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        <div>
          <section className="grid gap-8 rounded-lg border border-border bg-white p-6 md:grid-cols-[0.9fr_1.1fr]">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-background">
              <Image
                alt={`${product.product_name} sample visual`}
                className="object-cover"
                fill
                priority
                src={assetPath(product.image_main)}
              />
            </div>
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge>{product.category}</Badge>
                <Badge>Sample data</Badge>
              </div>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-navy">
                {product.product_name}
              </h1>
              <p className="mt-4 text-lg leading-8 text-muted">
                {product.seo_description} FOB price is available after quantity
                and OE confirmation.
              </p>
              <dl className="mt-6 grid gap-3 text-sm md:grid-cols-2">
                {[
                  ["Part No.", product.part_no],
                  ["MOQ", product.moq],
                  ["Lead time", product.lead_time],
                  ["FOB port", product.fob_port],
                ].map(([label, value]) => (
                  <div className="rounded-md bg-background p-3" key={label}>
                    <dt className="text-muted">{label}</dt>
                    <dd className="font-semibold text-navy">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
          <section className="mt-12">
            <SectionHeader eyebrow="Specs" title="Quick specifications" />
            <ProductSpecTable product={product} />
          </section>
          <section className="mt-12">
            <SectionHeader
              eyebrow="OE matching"
              title="OE and cross-reference numbers"
              description="Use these sample references for search structure only. Real fitment should be verified before order."
            />
            <CrossReferenceTable product={product} />
          </section>
          <section className="mt-12">
            <SectionHeader eyebrow="Related" title="Related products" />
            <RelatedProducts products={related} />
          </section>
        </div>
        <StickyRfqPanel product={product} />
      </div>
    </div>
  );
}
