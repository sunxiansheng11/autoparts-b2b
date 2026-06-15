import Link from "next/link";
import { SectionHeader } from "@/components/common/SectionHeader";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "雨刷片采购指南",
  description: "为售后市场项目选择无骨、混合式、有骨和后雨刷片的实用指南。",
  path: "/zh/resources/wiper-blade-buying-guide",
});

export default function ChineseWiperGuidePage() {
  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="采购资源"
        title="雨刷片采购指南"
        description="在试单前确认雨刷类型、尺寸组合、接头要求、包装、样品条款和外箱计划。"
      />
      <Link className="rounded-md bg-accent-orange px-5 py-3 font-semibold text-white" href="/zh/contact">
        联系雨刷采购
      </Link>
    </div>
  );
}
