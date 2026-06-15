import { Mail, MessageCircle, Phone } from "lucide-react";
import type { Product } from "@/types/product";
import { type Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

export function StickyRfqPanel({
  product,
  locale = "en",
}: {
  product?: Product;
  locale?: Locale;
}) {
  return (
    <aside className="rounded-lg border border-border bg-white p-5 shadow-sm lg:sticky lg:top-24">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-blue">
        {locale === "zh" ? "采购操作" : "Buyer action"}
      </p>
      <h2 className="mt-2 text-xl font-semibold text-navy">
        {locale === "zh" ? "联系获取 OE 匹配支持" : "Contact us for matching support"}
      </h2>
      <p className="mt-3 text-sm leading-7 text-muted">
        {locale === "zh"
          ? "FOB 价格需要在数量、OE、应用车型和包装信息确认后提供。"
          : "FOB price is available after quantity, OE, application, and packing confirmation."}
      </p>
      <div className="mt-5 grid gap-3">
        <a
          className="inline-flex items-center justify-center gap-2 rounded-md bg-accent-orange px-4 py-3 text-sm font-semibold text-white hover:bg-orange-600"
          href={`mailto:${siteConfig.salesEmail}${product ? `?subject=${encodeURIComponent(product.product_name)}` : ""}`}
        >
          <Mail className="h-4 w-4" />
          {locale === "zh" ? "邮件联系" : "Email Sales"}
        </a>
        <a
          className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-4 py-3 text-sm font-semibold text-navy hover:bg-background"
          href={`tel:${siteConfig.phone.replace(/[^\d+]/g, "")}`}
        >
          <Phone className="h-4 w-4" />
          {locale === "zh" ? `电话 ${siteConfig.phone}` : `Phone ${siteConfig.phone}`}
        </a>
        <span className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-4 py-3 text-sm font-semibold text-navy">
          <span className="rounded bg-green-50 px-2 py-1 text-xs text-green-700">
            {locale === "zh" ? "微信" : "WeChat"}
          </span>
          {siteConfig.wechat}
        </span>
        <a
          className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-4 py-3 text-sm font-semibold text-navy hover:bg-background"
          href={`https://wa.me/${siteConfig.whatsapp.replace(/[^\d]/g, "")}`}
        >
          <MessageCircle className="h-4 w-4" />
          {locale === "zh" ? "WhatsApp 联系" : "WhatsApp Us"}
        </a>
      </div>
    </aside>
  );
}
