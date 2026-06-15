import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/types/product";
import { Badge } from "@/components/common/Badge";
import { categoryName, type Locale, withLocale } from "@/lib/i18n";
import { assetPath, siteConfig } from "@/lib/site";

const productCardCopy: Record<
  string,
  {
    en: { title: string; summary: string };
    zh: { title: string; summary: string };
  }
> = {
  "oil-filters": {
    en: {
      title: "Automotive Oil Filters",
      summary: "Oil filters for passenger cars and commercial vehicle service.",
    },
    zh: {
      title: "汽车机油滤芯",
      summary: "各种乘用车和货运车的机油滤芯。",
    },
  },
  "air-filters": {
    en: {
      title: "Automotive Air Filters",
      summary: "Engine air filters for passenger cars and commercial vehicles.",
    },
    zh: {
      title: "汽车空气滤芯",
      summary: "各种乘用车和货运车的发动机空气滤芯。",
    },
  },
  "cabin-filters": {
    en: {
      title: "Automotive Cabin Filters",
      summary: "Cabin air filters for passenger cars and commercial vehicles.",
    },
    zh: {
      title: "汽车空调滤芯",
      summary: "各种乘用车和货运车的空调滤芯。",
    },
  },
  "fuel-filters": {
    en: {
      title: "Automotive Fuel Filters",
      summary: "Fuel filters for passenger cars and commercial vehicle service.",
    },
    zh: {
      title: "汽车燃油滤芯",
      summary: "各种乘用车和货运车的燃油滤芯。",
    },
  },
  "wiper-blades": {
    en: {
      title: "Automotive Wiper Blades",
      summary: "Wiper blades for passenger cars and commercial vehicles.",
    },
    zh: {
      title: "汽车雨刷片",
      summary: "各种乘用车和货运车的雨刷片。",
    },
  },
};

function getCardCopy(product: Product, locale: Locale) {
  return productCardCopy[product.category_slug]?.[locale] ?? {
    title: product.product_name,
    summary:
      locale === "zh"
        ? "适用于乘用车和货运车的常用汽车配件。"
        : "Fast-moving auto parts for passenger cars and commercial vehicles.",
  };
}

function buildMailto(product: Product, locale: Locale) {
  const copy = getCardCopy(product, locale);
  const subject =
    locale === "zh"
      ? `询价：${copy.title}`
      : `Product inquiry: ${copy.title}`;
  const body =
    locale === "zh"
      ? [
          "您好，我想咨询这个产品：",
          "",
          `产品：${copy.title}`,
          `页面：${withLocale(`/products/${product.category_slug}/${product.slug}`, locale)}`,
          "",
          "请回复可供应型号、数量、包装方式和报价信息。谢谢。",
        ].join("\n")
      : [
          "Hello, I would like to ask about this product:",
          "",
          `Product: ${copy.title}`,
          `Page: ${withLocale(`/products/${product.category_slug}/${product.slug}`, locale)}`,
          "",
          "Please reply with available models, quantity terms, packing options, and quotation details. Thank you.",
        ].join("\n");

  return `mailto:${siteConfig.salesEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ProductCard({
  product,
  locale = "en",
}: {
  product: Product;
  locale?: Locale;
}) {
  const href = withLocale(`/products/${product.category_slug}/${product.slug}`, locale);
  const copy = getCardCopy(product, locale);
  const mailto = buildMailto(product, locale);

  return (
    <article className="overflow-hidden rounded-lg border border-border bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={href}>
        <div className="relative aspect-[4/3] bg-background">
          <Image
            alt={`${product.product_name} ${locale === "zh" ? "示例产品图" : "sample product visual"}`}
            className="object-cover"
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            src={assetPath(product.image_main)}
          />
        </div>
      </Link>
      <div className="p-5">
        <div className="mb-3 flex flex-wrap gap-2">
          <Badge>{categoryName(product.category_slug, product.category, locale)}</Badge>
          <Badge>{locale === "zh" ? "示例数据" : "Sample data"}</Badge>
        </div>
        <h3 className="text-lg font-semibold leading-tight text-navy">
          <Link href={href}>
            {copy.title}
          </Link>
        </h3>
        <p className="mt-3 min-h-[3rem] text-sm leading-6 text-muted">
          {copy.summary}
        </p>
        <a
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent-blue hover:text-navy"
          href={mailto}
        >
          {locale === "zh" ? "询价此产品" : "Request quote for this part"}
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}
