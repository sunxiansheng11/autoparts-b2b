import { PackageCheck } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "包装方案",
  description: "中性包装、定制彩盒、外箱标签、混合 SKU 装箱、条码和托盘方案说明。",
  path: "/zh/packing",
});

const options = ["中性包装", "定制彩盒", "外箱标签", "混合 SKU 外箱", "条码 / 贴纸支持", "托盘方案"];

export default function ChinesePackingPage() {
  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="包装方案"
        title="适合试单和复购订单的包装选择"
        description="包装需要在产品、数量、设计稿、标签和装箱计划确认后确定。占位图区域后期可替换为真实包装照片。"
      />
      <div className="grid gap-5 md:grid-cols-3">
        {options.map((option) => (
          <div className="rounded-lg border border-border bg-white p-6" key={option}>
            <PackageCheck className="h-7 w-7 text-accent-blue" />
            <h2 className="mt-4 font-semibold text-navy">{option}</h2>
            <div className="mt-5 aspect-[4/3] rounded-md border border-dashed border-border bg-background" />
          </div>
        ))}
      </div>
    </div>
  );
}
