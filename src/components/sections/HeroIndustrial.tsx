import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { type Locale, withLocale } from "@/lib/i18n";
import { assetPath } from "@/lib/site";

const proofPoints = {
  en: [
  "OE number matching",
  "Mixed-SKU trial orders",
  "Neutral / custom packing",
  "FOB China ports",
  "Samples available",
  "24-hour business response",
  ],
  zh: [
    "OE 号码匹配",
    "混合 SKU 试单",
    "中性 / 定制包装",
    "中国港口 FOB",
    "支持样品确认",
    "工作日 24 小时内回复",
  ],
} satisfies Record<Locale, string[]>;

export function HeroIndustrial({ locale = "en" }: { locale?: Locale }) {
  return (
    <section className="bg-navy text-white">
      <div className="industrial-shell grid min-h-[640px] items-center gap-10 py-14 lg:grid-cols-[1fr_0.92fr]">
        <div className="max-w-3xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-white/65">
            {locale === "zh" ? "汽车后市场外贸询盘站" : "Automotive aftermarket sourcing"}
          </p>
          <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            {locale === "zh"
              ? "面向海外分销商的汽车滤芯与雨刷片供应"
              : "Automotive Filters & Wiper Blades for Aftermarket Distributors"}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
            {locale === "zh"
              ? "我们帮助进口商、批发商和分销商采购机油滤清器、燃油滤清器、空气滤清器、空调滤清器和雨刷片，支持 OE 交叉匹配、灵活包装和混合 SKU 试单。"
              : "We help importers and wholesalers source oil filters, fuel filters, air filters, cabin filters, and wiper blades with OE cross-reference matching, flexible packing, and mixed-SKU trial orders."}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              className="inline-flex items-center justify-center gap-2 rounded-md bg-accent-orange px-5 py-3 font-semibold text-white hover:bg-orange-600"
              href={withLocale("/contact", locale)}
            >
              {locale === "zh" ? "联系我们" : "Contact Us"}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              className="inline-flex items-center justify-center rounded-md border border-white/25 px-5 py-3 font-semibold text-white hover:bg-white/10"
              href={withLocale("/products", locale)}
            >
              {locale === "zh" ? "查看产品分类" : "View Product Categories"}
            </Link>
          </div>
          <div className="mt-8 grid gap-3 text-sm text-white/75 sm:grid-cols-2">
            {proofPoints[locale].map((point) => (
              <span className="inline-flex items-center gap-2" key={point}>
                <CheckCircle2 className="h-4 w-4 text-accent-orange" />
                {point}
              </span>
            ))}
          </div>
        </div>
        <div className="relative overflow-hidden rounded-lg border border-white/10 bg-white/5">
          <Image
            alt="Automotive filters and wiper blades arranged for B2B sourcing"
            className="h-full w-full object-cover"
            height={887}
            priority
            src={assetPath("/og/autoparts-hero.png")}
            width={1774}
          />
        </div>
      </div>
    </section>
  );
}
