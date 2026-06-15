import { SectionHeader } from "@/components/common/SectionHeader";
import { ContactMiniForm } from "@/components/forms/ContactMiniForm";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "联系方式",
  description: "通过邮箱、电话、微信或 WhatsApp 联系汽车滤芯、雨刷片和 OE 匹配采购支持。",
  path: "/zh/rfq",
});

export default function ChineseRfqPage() {
  return (
    <div className="industrial-shell grid gap-10 py-12 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <SectionHeader
          eyebrow="RFQ 询盘"
          title="请通过联系方式发送采购需求"
          description="当前网站暂时托管在 GitHub，在线询盘表单先暂停使用。请通过邮箱、电话、微信或 WhatsApp 发送 OE 号、数量、目的港和包装要求。"
        />
        <div className="rounded-lg border border-border bg-white p-5 text-sm leading-7 text-muted">
          <p>如有产品清单、图片或 OE 表格附件，建议直接发送到邮箱，便于核对匹配和报价细节。</p>
        </div>
      </div>
      <ContactMiniForm locale="zh" />
    </div>
  );
}
