import Link from "next/link";
import { SectionHeader } from "@/components/common/SectionHeader";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "汽车滤芯采购指南",
  description: "按 OE 号采购机油滤清器、燃油滤清器、空气滤清器和空调滤清器的实用指南。",
  path: "/zh/resources/automotive-filter-sourcing-guide",
});

export default function ChineseAutomotiveFilterGuidePage() {
  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="采购资源"
        title="汽车滤芯采购指南"
        description="从 OE 号、车型应用、尺寸、目标数量、目的港和包装要求开始，先确认样品和外箱细节，再推进复购订单。"
      />
      <Link className="rounded-md bg-accent-orange px-5 py-3 font-semibold text-white" href="/zh/contact">
        联系滤芯采购
      </Link>
    </div>
  );
}
