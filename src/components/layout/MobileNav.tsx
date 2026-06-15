"use client";

import Link from "next/link";
import { Languages, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { alternateLocalePath, type Locale, withLocale } from "@/lib/i18n";

export function MobileNav({
  locale,
  links,
}: {
  locale: Locale;
  links: [string, string][];
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="md:hidden">
      <button
        aria-label="Open navigation"
        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border bg-white"
        onClick={() => setOpen(true)}
        type="button"
      >
        <Menu className="h-5 w-5" />
      </button>
      {open ? (
        <div className="fixed inset-0 z-50 bg-navy/45">
          <div className="ml-auto h-full w-80 max-w-[86vw] bg-white p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-navy">
                {locale === "zh" ? "菜单" : "Menu"}
              </span>
              <button
                aria-label="Close navigation"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-border"
                onClick={() => setOpen(false)}
                type="button"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-8 grid gap-2">
              <div className="mb-3 flex items-center gap-2 rounded-md border border-border p-2 text-sm font-semibold">
                <Languages className="h-4 w-4 text-muted" />
                <Link
                  className={`rounded px-2 py-1 ${locale === "en" ? "bg-background text-accent-blue" : ""}`}
                  href={alternateLocalePath(pathname, "en")}
                  onClick={() => setOpen(false)}
                >
                  EN
                </Link>
                <Link
                  className={`rounded px-2 py-1 ${locale === "zh" ? "bg-background text-accent-blue" : ""}`}
                  href={alternateLocalePath(pathname, "zh")}
                  onClick={() => setOpen(false)}
                >
                  中文
                </Link>
              </div>
              {links.map(([label, href]) => (
                <Link
                  className="rounded-md px-3 py-3 text-base font-medium text-navy hover:bg-background"
                  href={withLocale(href, locale)}
                  key={href}
                  onClick={() => setOpen(false)}
                >
                  {label}
                </Link>
              ))}
              <Link
                className="mt-3 rounded-md bg-accent-orange px-3 py-3 text-base font-semibold text-white"
                href={withLocale("/contact", locale)}
                onClick={() => setOpen(false)}
              >
                {locale === "zh" ? "联系我们" : "Contact Us"}
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
