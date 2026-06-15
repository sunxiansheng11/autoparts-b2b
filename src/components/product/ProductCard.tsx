"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle, Phone, X } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/types/product";
import { type Locale, withLocale } from "@/lib/i18n";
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

export function ProductCard({
  product,
  locale = "en",
}: {
  product: Product;
  locale?: Locale;
}) {
  const href = withLocale(`/products/${product.category_slug}/${product.slug}`, locale);
  const copy = getCardCopy(product, locale);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const contactRows = [
    {
      icon: Mail,
      label: locale === "zh" ? "邮箱" : "Email",
      value: siteConfig.salesEmail,
    },
    {
      icon: Phone,
      label: locale === "zh" ? "电话" : "Phone",
      value: siteConfig.phone,
    },
    {
      label: locale === "zh" ? "微信" : "WeChat",
      value: siteConfig.wechat,
    },
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: siteConfig.whatsapp,
    },
  ];

  return (
    <>
      <article className="overflow-hidden rounded-lg border border-border bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
        <Link href={href}>
          <div className="relative aspect-[4/3] bg-background">
            <Image
              alt={copy.title}
              className="object-cover"
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              src={assetPath(product.image_main)}
            />
          </div>
        </Link>
        <div className="p-5">
          <h3 className="text-lg font-semibold leading-tight text-navy">
            <Link href={href}>{copy.title}</Link>
          </h3>
          <p className="mt-3 min-h-[3rem] text-sm leading-6 text-muted">
            {copy.summary}
          </p>
          <button
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent-blue hover:text-navy"
            onClick={() => setIsContactOpen(true)}
            type="button"
          >
            {locale === "zh" ? "询价此产品" : "Request quote for this part"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </article>

      {isContactOpen ? (
        <div
          aria-modal="true"
          className="fixed inset-0 z-50 grid place-items-center bg-navy/45 px-4"
          role="dialog"
        >
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-accent-blue">
                  {copy.title}
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-navy">
                  {locale === "zh" ? "联系方式" : "Contact details"}
                </h2>
              </div>
              <button
                aria-label={locale === "zh" ? "关闭" : "Close"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border text-navy hover:bg-background"
                onClick={() => setIsContactOpen(false)}
                type="button"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-6 grid gap-3">
              {contactRows.map((row) => {
                const Icon = row.icon;
                return (
                  <div
                    className="flex items-center gap-3 rounded-md border border-border bg-background p-3 text-sm"
                    key={row.label}
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white text-navy">
                      {Icon ? (
                        <Icon className="h-4 w-4" />
                      ) : (
                        <span className="text-xs font-semibold">
                          {locale === "zh" ? "微信" : "WX"}
                        </span>
                      )}
                    </span>
                    <span>
                      <span className="block text-xs text-muted">
                        {row.label}
                      </span>
                      <span className="font-semibold text-navy">{row.value}</span>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
