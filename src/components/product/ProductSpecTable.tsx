import type { Product } from "@/types/product";
import type { Locale } from "@/lib/i18n";

export function ProductSpecTable({
  product,
  locale = "en",
}: {
  product: Product;
  locale?: Locale;
}) {
  const rows = [
    [locale === "zh" ? "零件号" : "Part number", product.part_no],
    [locale === "zh" ? "分类" : "Category", product.category],
    [locale === "zh" ? "应用场景" : "Application", product.application],
    [locale === "zh" ? "适配品牌" : "Vehicle make", product.vehicle_make],
    [locale === "zh" ? "适配车型" : "Vehicle model", product.vehicle_model],
    [locale === "zh" ? "年份范围" : "Year range", product.year_range],
    [
      locale === "zh" ? "尺寸" : "Dimensions",
      product.dimensions || (locale === "zh" ? "按样品 / OE 确认" : "Confirm by sample / OE"),
    ],
    [locale === "zh" ? "材料" : "Material", product.material],
    [locale === "zh" ? "滤材 / 雨刷类型" : "Media / blade type", product.filtration_media || product.blade_type],
    ["MOQ", product.moq],
    [locale === "zh" ? "样品" : "Samples", product.sample_available],
    [locale === "zh" ? "交期" : "Lead time", product.lead_time],
    ["FOB port", product.fob_port],
    [locale === "zh" ? "包装" : "Packing", product.packing],
    [locale === "zh" ? "外箱尺寸" : "Carton size", product.carton_size],
    [locale === "zh" ? "毛重 / 净重" : "Gross / net weight", `${product.gross_weight} / ${product.net_weight}`],
    [locale === "zh" ? "证书" : "Certificates", product.certificates],
    [locale === "zh" ? "更新日期" : "Updated", product.updated_at],
  ];

  return (
    <div className="table-scroll rounded-lg border border-border bg-white">
      <table className="min-w-[720px] w-full text-left text-sm">
        <tbody>
          {rows.map(([label, value]) => (
            <tr className="border-b border-border last:border-b-0" key={label}>
              <th className="w-56 bg-background px-4 py-3 font-semibold text-navy">
                {label}
              </th>
              <td className="px-4 py-3 text-muted">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
