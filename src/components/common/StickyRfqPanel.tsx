import Link from "next/link";
import { Mail, MessageCircle, Send } from "lucide-react";
import type { Product } from "@/types/product";
import { type Locale, withLocale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

export function StickyRfqPanel({
  product,
  locale = "en",
}: {
  product?: Product;
  locale?: Locale;
}) {
  const href = product
    ? `${withLocale("/rfq", locale)}?product=${encodeURIComponent(product.slug)}&category=${encodeURIComponent(product.category)}`
    : withLocale("/rfq", locale);

  return (
    <aside className="rounded-lg border border-border bg-white p-5 shadow-sm lg:sticky lg:top-24">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent-blue">
        {locale === "zh" ? "采购操作" : "Buyer action"}
      </p>
      <h2 className="mt-2 text-xl font-semibold text-navy">
        {locale === "zh" ? "申请报价和 OE 匹配支持" : "Request quote and matching support"}
      </h2>
      <p className="mt-3 text-sm leading-7 text-muted">
        {locale === "zh"
          ? "FOB 价格需要在数量、OE、应用车型和包装要求确认后提供。"
          : "FOB price is available after quantity, OE, application, and packing confirmation."}
      </p>
      <div className="mt-5 grid gap-3">
        <Link
          className="inline-flex items-center justify-center gap-2 rounded-md bg-accent-orange px-4 py-3 text-sm font-semibold text-white hover:bg-orange-600"
          href={href}
        >
          <Send className="h-4 w-4" />
          {locale === "zh" ? "申请报价" : "Request Quote"}
        </Link>
        <a
          className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-4 py-3 text-sm font-semibold text-navy hover:bg-background"
          href={`mailto:${siteConfig.salesEmail}`}
        >
          <Mail className="h-4 w-4" />
          {locale === "zh" ? "发送 OE 清单" : "Send OE List"}
        </a>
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
