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
import { categoryName } from "@/lib/i18n";
import { getProduct, getPublishedProducts, getRelatedProducts } from "@/lib/products";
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
    title: `${product.product_name} 中文详情`,
    description: `${product.product_name} 的中文 B2B 询盘详情页，包含 OE 号、交叉参考、MOQ、包装、交期和 FOB 港口信息。`,
    path: `/zh/products/${product.category_slug}/${product.slug}`,
    image: product.image_main,
  });
}

export default async function ChineseProductDetailPage({ params }: Props) {
  const { category, slug } = await params;
  const product = getProduct(category, slug);
  if (!product) notFound();

  const categoryZh = categoryName(product.category_slug, product.category, "zh");
  const related = getRelatedProducts(product);
  const breadcrumbs = [
    { name: "产品中心", path: "/zh/products" },
    { name: categoryZh, path: `/zh/products/${product.category_slug}` },
    {
      name: product.product_name,
      path: `/zh/products/${product.category_slug}/${product.slug}`,
    },
  ];

  return (
    <div className="industrial-shell py-12">
      <JsonLd data={[productSchema(product), breadcrumbSchema(breadcrumbs)]} />
      <Breadcrumbs
        locale="zh"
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
                alt={`${product.product_name} 示例产品图`}
                className="object-cover"
                fill
                priority
                src={assetPath(product.image_main)}
              />
            </div>
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge>{categoryZh}</Badge>
                <Badge>示例数据</Badge>
              </div>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-navy">
                {product.product_name}
              </h1>
              <p className="mt-4 text-lg leading-8 text-muted">
                本页面用于展示 {product.product_name} 的 B2B 询盘结构。FOB
                价格需要在数量、OE 和包装确认后提供。
              </p>
              <dl className="mt-6 grid gap-3 text-sm md:grid-cols-2">
                {[
                  ["零件号", product.part_no],
                  ["MOQ", product.moq],
                  ["交期", product.lead_time],
                  ["FOB 港口", product.fob_port],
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
            <SectionHeader eyebrow="规格" title="快速参数" />
            <ProductSpecTable locale="zh" product={product} />
          </section>
          <section className="mt-12">
            <SectionHeader
              eyebrow="OE 匹配"
              title="OE 号和交叉参考号"
              description="这些参考号用于展示搜索结构。真实适配关系需在下单前再次确认。"
            />
            <CrossReferenceTable locale="zh" product={product} />
          </section>
          <section className="mt-12">
            <SectionHeader eyebrow="相关产品" title="同类产品" />
            <RelatedProducts locale="zh" products={related} />
          </section>
        </div>
        <StickyRfqPanel locale="zh" product={product} />
      </div>
    </div>
  );
}
