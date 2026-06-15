import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@/types/product";
import {
  categoryDescription,
  categoryName,
  type Locale,
  withLocale,
} from "@/lib/i18n";

export function CategoryCards({
  categories,
  locale = "en",
}: {
  categories: Category[];
  locale?: Locale;
}) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
      {categories.map((category) => (
        <Link
          className="rounded-lg border border-border bg-white p-5 shadow-sm hover:-translate-y-0.5 hover:shadow-md"
          href={withLocale(`/products/${category.slug}`, locale)}
          key={category.slug}
        >
          <p className="text-lg font-semibold text-navy">
            {categoryName(category.slug, category.name, locale)}
          </p>
          <p className="mt-3 text-sm leading-7 text-muted">{category.description}</p>
          {locale === "zh" ? (
            <p className="mt-2 text-sm leading-7 text-muted">
              {categoryDescription(category.slug, category.description, locale)}
            </p>
          ) : null}
          <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent-blue">
            {locale === "zh" ? "查看分类" : "View category"}
            <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      ))}
    </div>
  );
}
