import { SectionHeader } from "@/components/common/SectionHeader";
import { QualityHighlights } from "@/components/sections/QualityHighlights";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "质量流程",
  description: "供应商筛选、样品检查、尺寸核对、包装检查和出货前照片确认。",
  path: "/zh/quality",
});

export default function ChineseQualityPage() {
  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="质量流程"
        title="围绕 B2B 采购的真实质量检查"
        description="不做不现实的零缺陷承诺，而是把供应商筛选、样品确认、尺寸核对、包装检查和出货前照片确认做清楚。"
      />
      <QualityHighlights locale="zh" />
    </div>
  );
}
