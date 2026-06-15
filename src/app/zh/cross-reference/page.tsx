import Link from "next/link";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProductSearch } from "@/components/product/ProductSearch";
import { RfqProcess } from "@/components/sections/RfqProcess";
import { getCategories } from "@/lib/categories";
import { getPublishedProducts } from "@/lib/products";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "OE 交叉参考匹配",
  description: "发送 OE 号、供应商零件号或产品照片，我们协助匹配汽车滤芯和雨刷片。",
  path: "/zh/cross-reference",
});

export default function ChineseCrossReferencePage() {
  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="OE 交叉查询"
        title="发送 OE 号、供应商参考号或产品照片"
        description="我们会根据您的目标市场匹配合适的汽车滤芯和雨刷片，并确认 MOQ、包装、交期和 FOB 报价条件。"
      />
      <div className="mb-12 rounded-lg border border-border bg-white p-6">
        <RfqProcess locale="zh" />
        <Link
          className="mt-6 inline-flex rounded-md bg-accent-orange px-5 py-3 font-semibold text-white hover:bg-orange-600"
          href="/zh/contact"
        >
          邮件发送 OE 清单
        </Link>
      </div>
      <ProductSearch categories={getCategories()} locale="zh" products={getPublishedProducts()} />
    </div>
  );
}
