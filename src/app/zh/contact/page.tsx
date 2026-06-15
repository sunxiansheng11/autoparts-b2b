import { SectionHeader } from "@/components/common/SectionHeader";
import { ContactMiniForm } from "@/components/forms/ContactMiniForm";
import { siteConfig } from "@/lib/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "联系我们",
  description: "联系 Autoflow Parts，获取汽车滤芯、雨刷片、OE 匹配和采购支持。",
  path: "/zh/contact",
});

export default function ChineseContactPage() {
  return (
    <div className="industrial-shell grid gap-10 py-12 lg:grid-cols-[1fr_360px]">
      <div>
        <SectionHeader
          eyebrow="联系我们"
          title="发送产品清单、OE 号码和包装要求"
          description="当前网站暂时托管在 GitHub，先不收集在线表单。请通过邮箱、电话、微信或 WhatsApp 发送采购清单。"
        />
        <dl className="grid gap-4 rounded-lg border border-border bg-white p-6">
          {[
            ["公司", siteConfig.companyName],
            ["商务邮箱", siteConfig.salesEmail],
            ["电话", siteConfig.phone],
            ["微信", siteConfig.wechat],
            ["WhatsApp", siteConfig.whatsapp],
            ["服务说明", "中国供应链采购与出口协调，服务全球汽车后市场买家"],
            ["工作时间", "周一至周五，中国时间 9:00-18:00"],
          ].map(([label, value]) => (
            <div className="grid gap-1 md:grid-cols-[180px_1fr]" key={label}>
              <dt className="font-semibold text-navy">{label}</dt>
              <dd className="text-muted">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <ContactMiniForm locale="zh" />
    </div>
  );
}
