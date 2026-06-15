import type { Product } from "@/types/product";
import type { Locale } from "@/lib/i18n";

export function CrossReferenceTable({
  product,
  locale = "en",
}: {
  product: Product;
  locale?: Locale;
}) {
  const rows = [
    ...product.oe_numbers.map((value) => [locale === "zh" ? "OE 号码" : "OE number", value]),
    ...product.cross_references.map((value) => [locale === "zh" ? "交叉参考" : "Cross reference", value]),
  ];

  return (
    <div className="table-scroll rounded-lg border border-border bg-white">
      <table className="min-w-[560px] w-full text-left text-sm">
        <thead className="bg-navy text-white">
          <tr>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3">{locale === "zh" ? "参考号" : "Reference"}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([type, value]) => (
            <tr className="border-b border-border last:border-b-0" key={value}>
              <td className="px-4 py-3 font-medium text-navy">{type}</td>
              <td className="px-4 py-3 text-muted">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
