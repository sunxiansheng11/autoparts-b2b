import type { Locale } from "@/lib/i18n";

const highlights = {
  en: [
  "Supplier screening",
  "Sample checking",
  "Dimension verification",
  "Packing inspection",
  "Pre-shipment photo confirmation",
  "Certificate handling upon request",
  ],
  zh: ["供应商筛选", "样品检查", "尺寸核对", "包装检查", "出货前照片确认", "证书按需处理"],
} satisfies Record<Locale, string[]>;

export function QualityHighlights({ locale = "en" }: { locale?: Locale }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {highlights[locale].map((item) => (
        <div className="rounded-lg border border-border bg-white p-5" key={item}>
          <p className="font-semibold text-navy">{item}</p>
          <p className="mt-2 text-sm leading-7 text-muted">
            {locale === "zh"
              ? "围绕采购决策做真实可执行的检查，不使用夸大承诺或虚假文件。"
              : "Practical checks for sourcing decisions without unrealistic quality promises or fake documentation."}
          </p>
        </div>
      ))}
    </div>
  );
}
