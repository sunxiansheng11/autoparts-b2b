"use client";

import Link from "next/link";
import { Languages, Send } from "lucide-react";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";
import { MobileNav } from "@/components/layout/MobileNav";
import { alternateLocalePath, localeFromPath, type Locale, withLocale } from "@/lib/i18n";

const navLinks: Record<Locale, [string, string][]> = {
  en: [
    ["Products", "/products"],
    ["Cross Reference", "/cross-reference"],
    ["Quality", "/quality"],
    ["Packing", "/packing"],
    ["Shipping", "/shipping"],
    ["Blog", "/blog"],
  ],
  zh: [
    ["产品中心", "/products"],
    ["OE 交叉查询", "/cross-reference"],
    ["质量流程", "/quality"],
    ["包装方案", "/packing"],
    ["物流出口", "/shipping"],
    ["采购文章", "/blog"],
  ],
};

export function Header() {
  const pathname = usePathname();
  const locale = localeFromPath(pathname);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/92 backdrop-blur">
      <div className="industrial-shell flex h-18 items-center justify-between gap-4">
        <Link className="flex items-center gap-3" href={withLocale("/", locale)}>
          <span className="grid h-10 w-10 place-items-center rounded-md bg-navy text-sm font-bold text-white">
            AP
          </span>
          <span>
            <span className="block text-base font-semibold leading-tight text-navy">
              {siteConfig.companyName}
            </span>
            <span className="block text-xs leading-tight text-muted">
              {locale === "zh" ? "汽配外贸询盘站" : "Aftermarket sourcing"}
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-navy md:flex">
          {navLinks[locale].map(([label, href]) => (
            <Link className="hover:text-accent-blue" href={withLocale(href, locale)} key={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <div className="inline-flex items-center gap-1 rounded-md border border-border bg-white p-1 text-sm font-semibold text-navy">
            <Languages className="ml-2 h-4 w-4 text-muted" />
            <Link
              className={`rounded px-2 py-1 ${locale === "en" ? "bg-background text-accent-blue" : "hover:bg-background"}`}
              href={alternateLocalePath(pathname, "en")}
            >
              EN
            </Link>
            <Link
              className={`rounded px-2 py-1 ${locale === "zh" ? "bg-background text-accent-blue" : "hover:bg-background"}`}
              href={alternateLocalePath(pathname, "zh")}
            >
              中文
            </Link>
          </div>
          <Link
            className="inline-flex items-center gap-2 rounded-md bg-accent-orange px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-orange-600"
            href={withLocale("/rfq", locale)}
          >
            <Send className="h-4 w-4" />
            {locale === "zh" ? "发送询盘" : "Send RFQ"}
          </Link>
        </div>
        <MobileNav locale={locale} links={navLinks[locale]} />
      </div>
    </header>
  );
}
