import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProductSearch } from "@/components/product/ProductSearch";
import { RfqProcess } from "@/components/sections/RfqProcess";
import { getCategories, getCategory } from "@/lib/categories";
import { categoryName } from "@/lib/i18n";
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
  const name = categoryName(category.slug, category.name, "zh");
  return createMetadata({
    title: name,
    description: `${name} 外贸 B2B 询盘分类页，支持 OE 匹配、样品、包装、MOQ 和 FOB 报价沟通。`,
    path: `/zh/products/${category.slug}`,
  });
}

export default async function ChineseCategoryPage({ params }: Props) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const name = categoryName(category.slug, category.name, "zh");
  const allProducts = getPublishedProducts();
  const categories = getCategories();

  return (
    <div className="industrial-shell py-12">
      <Breadcrumbs
        locale="zh"
        items={[
          { name: "产品中心", href: "/zh/products" },
          { name, href: `/zh/products/${category.slug}` },
        ]}
      />
      <div className="mt-8 rounded-lg bg-navy p-8 text-white md:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
          产品分类页
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">{name}</h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-white/75">
          面向海外进口商、批发商和分销商的 {name} 采购页面，支持 OE 交叉参考、包装协调、
          样品条款、MOQ 和 FOB 港口确认。
        </p>
      </div>
      <section className="grid gap-8 py-12 lg:grid-cols-[1fr_0.85fr]">
        <div className="prose prose-slate max-w-none">
          <h2 className="text-2xl font-semibold text-navy">{name} 采购说明</h2>
          <p>
            本分类适合汽车配件进口商、售后市场分销商、批发商、电商卖家和维修连锁采购团队。
            客户可以发送 OE 号、供应商参考号、车型应用、尺寸或产品照片，我们会先核对匹配关系，
            再确认包装、MOQ、交期、FOB 港口和样品条款。
          </p>
          <p>
            页面内容围绕 B2B 询盘转化设计，不公开未经确认的精确价格。真实报价需要结合采购数量、
            OE 匹配、包装方式、外箱计划和供应商实时情况确认。
          </p>
          <p>
            如果您还不确定具体型号，可以先发送现有供应商编号、产品照片或尺寸。混合 SKU 试单可在
            MOQ 和装箱方式可行的情况下讨论。
          </p>
        </div>
        <div className="rounded-lg border border-border bg-white p-6">
          <h2 className="text-xl font-semibold text-navy">常见应用场景</h2>
          <ul className="mt-4 grid gap-3 text-muted">
            {category.applications.map((item) => (
              <li className="border-l-2 border-accent-blue pl-3" key={item}>
                {item}
              </li>
            ))}
          </ul>
          <Link
            className="mt-6 inline-flex rounded-md bg-accent-orange px-4 py-3 font-semibold text-white"
            href="/zh/contact"
          >
            联系我们
          </Link>
        </div>
      </section>
      <SectionHeader
        eyebrow="产品列表"
        title={`${name} 示例产品`}
        description="在当前分类内搜索 OE 号、交叉参考号、零件号或车型应用。"
      />
      <ProductSearch
        categories={categories}
        initialCategory={category.slug}
        locale="zh"
        products={allProducts}
      />
      <section className="mt-14">
        <SectionHeader eyebrow="询盘流程" title="匹配与报价流程" />
        <RfqProcess locale="zh" />
      </section>
    </div>
  );
}
