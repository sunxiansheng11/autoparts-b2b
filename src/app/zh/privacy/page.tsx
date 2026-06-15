import { SectionHeader } from "@/components/common/SectionHeader";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "隐私说明",
  description: "RFQ 和联系表单提交信息的隐私说明。",
  path: "/zh/privacy",
});

export default function ChinesePrivacyPage() {
  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="隐私说明"
        title="询盘信息仅用于采购沟通"
        description="公司、联系人、国家、产品和留言信息仅用于处理 RFQ 和销售沟通。正式上线前建议替换为经过法律审核的隐私政策。"
      />
    </div>
  );
}
