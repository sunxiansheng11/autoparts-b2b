import { Mail, MessageCircle, Phone } from "lucide-react";
import { type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

export function ContactMiniForm({ locale = "en" }: { locale?: Locale }) {
  return (
    <div className="rounded-lg border border-border bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold text-navy">
        {locale === "zh" ? "联系销售" : "Talk to sales"}
      </h2>
      <p className="mt-3 text-muted">
        {locale === "zh"
          ? "发送 OE 清单、产品照片和目的港信息，我们会通过邮箱或电话核对匹配和报价细节。"
          : "Send your OE list, product photos, and destination port. We will review matching and quotation details."}
      </p>
      <div className="mt-6 grid gap-3">
        <a
          className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-3 font-semibold text-navy hover:bg-background"
          href={`mailto:${siteConfig.salesEmail}`}
        >
          <Mail className="h-4 w-4" />
          {siteConfig.salesEmail}
        </a>
        <a
          className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-3 font-semibold text-navy hover:bg-background"
          href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
        >
          <Phone className="h-4 w-4" />
          {locale === "zh" ? `电话 ${siteConfig.phone}` : `Phone ${siteConfig.phone}`}
        </a>
        <span className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-3 font-semibold text-navy">
          <span className="rounded bg-green-50 px-2 py-1 text-xs text-green-700">
            {locale === "zh" ? "微信" : "WeChat"}
          </span>
          {siteConfig.wechat}
        </span>
        <a
          className="inline-flex items-center gap-2 rounded-md border border-border px-4 py-3 font-semibold text-navy hover:bg-background"
          href={`https://wa.me/${siteConfig.whatsapp.replace(/[^\d]/g, "")}`}
        >
          <MessageCircle className="h-4 w-4" />
          WhatsApp {siteConfig.whatsapp}
        </a>
      </div>
    </div>
  );
}
