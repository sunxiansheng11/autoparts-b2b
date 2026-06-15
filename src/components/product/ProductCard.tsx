import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/types/product";
import { Badge } from "@/components/common/Badge";
import { categoryName, type Locale, withLocale } from "@/lib/i18n";
import { assetPath } from "@/lib/site";

export function ProductCard({
  product,
  locale = "en",
}: {
  product: Product;
  locale?: Locale;
}) {
  const href = withLocale(`/products/${product.category_slug}/${product.slug}`, locale);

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
            {product.product_name}
          </Link>
        </h3>
        <dl className="mt-4 grid gap-2 text-sm text-muted">
          <div className="flex justify-between gap-4">
            <dt>{locale === "zh" ? "零件号" : "Part No."}</dt>
            <dd className="font-medium text-foreground">{product.part_no}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>MOQ</dt>
            <dd className="font-medium text-foreground">{product.moq}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>{locale === "zh" ? "交期" : "Lead time"}</dt>
            <dd className="font-medium text-foreground">{product.lead_time}</dd>
          </div>
        </dl>
        <p className="mt-4 line-clamp-2 text-sm text-muted">
          {locale === "zh" ? "OE 预览" : "OE preview"}:{" "}
          {product.oe_numbers.slice(0, 3).join(", ")}
        </p>
        <Link
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent-blue hover:text-navy"
          href={href}
        >
          {locale === "zh" ? "询价此产品" : "Request quote for this part"}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
