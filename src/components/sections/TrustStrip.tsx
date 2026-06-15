import type { Locale } from "@/lib/i18n";

const items = {
  en: [
  "OE / supplier part number matching",
  "FOB Ningbo, Shanghai, Guangzhou, Shenzhen",
  "Neutral packing and buyer label support",
  "Pre-shipment photo confirmation",
  ],
  zh: [
    "OE / 供应商零件号匹配",
    "FOB 宁波、上海、广州、深圳",
    "中性包装和客户标签支持",
    "出货前照片确认",
  ],
} satisfies Record<Locale, string[]>;

export function TrustStrip({ locale = "en" }: { locale?: Locale }) {
  return (
    <section className="border-b border-border bg-white">
      <div className="industrial-shell grid gap-4 py-5 text-sm font-medium text-navy md:grid-cols-4">
        {items[locale].map((item) => (
          <div className="border-l-2 border-accent-blue pl-4" key={item}>
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}
