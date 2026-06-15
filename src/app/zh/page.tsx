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
  title: "汽车滤芯与雨刷片外贸 B2B 询盘网站",
  description:
    "面向海外进口商、批发商和分销商的汽车滤芯、雨刷片和快消汽配询盘网站，支持 OE 匹配、包装、样品和 FOB 报价沟通。",
  path: "/zh",
});

export default function ChineseHome() {
  const categories = getCategories();
  const featured = getFeaturedProducts();

  return (
    <>
      <HeroIndustrial locale="zh" />
      <TrustStrip locale="zh" />
      <section className="industrial-shell py-16">
        <SectionHeader
          eyebrow="产品分类"
          title="面向海外采购商的快消汽配产品线"
          description="客户可以从一个分类开始，也可以发送混合 OE 清单。产品页面由 CSV 数据生成，后期扩展产品时不需要硬编码页面。"
        />
        <CategoryCards categories={categories} locale="zh" />
      </section>
      <section className="bg-white py-16">
        <div className="industrial-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader
            eyebrow="OE 匹配"
            title="围绕询盘转化设计的交叉参考流程"
            description="采购商可以发送 OE 号、供应商零件号、尺寸或产品照片。我们先确认应用车型、包装、MOQ 和 FOB 条款，再进入正式报价。"
          />
          <RfqProcess locale="zh" />
        </div>
      </section>
      <section className="industrial-shell py-16">
        <SectionHeader
          eyebrow="质量与包装"
          title="真实、可执行的采购检查流程"
          description="首版不使用虚假证书、虚假客户案例或夸大宣传，只突出采购商真正关心的匹配、样品、包装和交付信息。"
        />
        <QualityHighlights locale="zh" />
      </section>
      <section className="bg-white py-16">
        <div className="industrial-shell">
          <SectionHeader
            eyebrow="示例产品"
            title="由 CSV 数据生成的产品页面"
            description="当前产品为 sample data，用于展示结构和页面效果。正式上线前请替换为真实产品数据和图片。"
          />
          <ProductGrid locale="zh" products={featured} />
        </div>
      </section>
      <section className="bg-navy py-16 text-white">
        <div className="industrial-shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-semibold">准备发送 OE 清单询价？</h2>
            <p className="mt-3 max-w-2xl text-white/70">
              请通过邮箱、电话、微信或 WhatsApp 提供产品分类、数量、目的港和包装要求。
            </p>
          </div>
          <Link
            className="inline-flex rounded-md bg-accent-orange px-5 py-3 font-semibold text-white hover:bg-orange-600"
            href="/zh/contact"
          >
            联系我们
          </Link>
        </div>
      </section>
    </>
  );
}
