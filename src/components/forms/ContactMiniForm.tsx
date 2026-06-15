import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import { type Locale, withLocale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

export function ContactMiniForm({ locale = "en" }: { locale?: Locale }) {
  return (
    <div className="rounded-lg border border-border bg-white p-6 shadow-sm">
      <h2 className="text-2xl font-semibold text-navy">
        {locale === "zh" ? "联系销售" : "Talk to sales"}
      </h2>
      <p className="mt-3 text-muted">
        {locale === "zh"
          ? "发送 OE 清单、产品照片和目的港信息，我们会核对匹配和报价细节。"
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
          href={`https://wa.me/${siteConfig.whatsapp.replace(/[^\d]/g, "")}`}
        >
          <MessageCircle className="h-4 w-4" />
          {siteConfig.whatsapp}
        </a>
        <Link
          className="inline-flex items-center justify-center rounded-md bg-accent-orange px-4 py-3 font-semibold text-white hover:bg-orange-600"
          href={withLocale("/rfq", locale)}
        >
          {locale === "zh" ? "打开询盘表单" : "Open RFQ form"}
        </Link>
      </div>
    </div>
  );
}
