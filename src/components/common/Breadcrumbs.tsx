import Link from "next/link";
import type { Locale } from "@/lib/i18n";

export function Breadcrumbs({
  items,
  locale = "en",
}: {
  items: { name: string; href: string }[];
  locale?: Locale;
}) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link className="hover:text-accent-blue" href={locale === "zh" ? "/zh" : "/"}>
            {locale === "zh" ? "首页" : "Home"}
          </Link>
        </li>
        {items.map((item) => (
          <li className="flex items-center gap-2" key={item.href}>
            <span>/</span>
            <Link className="hover:text-accent-blue" href={item.href}>
              {item.name}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
