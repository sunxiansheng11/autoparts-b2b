"use client";

import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { usePathname } from "next/navigation";
import { getCategories } from "@/lib/categories";
import { categoryName, localeFromPath, withLocale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site";

export function Footer() {
  const categories = getCategories();
  const locale = localeFromPath(usePathname());

  return (
    <footer className="border-t border-border bg-navy text-white">
      <div className="industrial-shell grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <p className="text-xl font-semibold">{siteConfig.companyName}</p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-white/70">
            {locale === "zh"
              ? "面向进口商、批发商、分销商和维修连锁采购的汽车滤芯、雨刷及快消汽配询盘网站。"
              : "Automotive filters and wiper blades for importers, wholesalers, distributors, and repair chain procurement buyers."}
          </p>
          <div className="mt-6 grid gap-2 text-sm text-white/80">
            <span className="inline-flex items-center gap-2">
              <Mail className="h-4 w-4" />
              {siteConfig.salesEmail}
            </span>
            <span className="inline-flex items-center gap-2">
              <Phone className="h-4 w-4" />
              {locale === "zh" ? "电话" : "Phone"} {siteConfig.phone}
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="rounded bg-white/10 px-2 py-0.5 text-[11px] font-semibold">
                {locale === "zh" ? "微信" : "WeChat"}
              </span>
              {siteConfig.wechat}
            </span>
            <span className="inline-flex items-center gap-2">
              <MessageCircle className="h-4 w-4" />
              WhatsApp {siteConfig.whatsapp}
            </span>
          </div>
        </div>
        <div>
          <p className="font-semibold">{locale === "zh" ? "产品" : "Products"}</p>
          <div className="mt-4 grid gap-2 text-sm text-white/70">
            {categories.map((category) => (
              <Link href={withLocale(`/products/${category.slug}`, locale)} key={category.slug}>
                {categoryName(category.slug, category.name, locale)}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="font-semibold">{locale === "zh" ? "公司" : "Company"}</p>
          <div className="mt-4 grid gap-2 text-sm text-white/70">
            <Link href={withLocale("/quality", locale)}>{locale === "zh" ? "质量流程" : "Quality"}</Link>
            <Link href={withLocale("/contact", locale)}>{locale === "zh" ? "联系我们" : "Contact"}</Link>
          </div>
        </div>
        <div>
          <p className="font-semibold">{locale === "zh" ? "采购工具" : "Buyer Tools"}</p>
          <div className="mt-4 grid gap-2 text-sm text-white/70">
            <Link href={withLocale("/cross-reference", locale)}>{locale === "zh" ? "OE 交叉查询" : "Cross Reference"}</Link>
            <Link href={withLocale("/contact", locale)}>{locale === "zh" ? "联系方式" : "Contact Details"}</Link>
            <Link href={withLocale("/shipping", locale)}>{locale === "zh" ? "物流出口" : "Shipping"}</Link>
            <Link href={withLocale("/privacy", locale)}>{locale === "zh" ? "隐私说明" : "Privacy"}</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="industrial-shell text-xs text-white/60">
          {locale === "zh"
            ? "当前网站包含示例内容。正式上线前请替换真实公司、产品和联系方式。"
            : "Sample website content. Replace company, product, and contact details with verified business information before public launch."}
        </div>
      </div>
    </footer>
  );
}
