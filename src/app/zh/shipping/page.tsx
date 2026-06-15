import { SectionHeader } from "@/components/common/SectionHeader";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "物流出口",
  description: "FOB 中国港口、样品快递、批量海运或空运，以及目的港信息要求。",
  path: "/zh/shipping",
});

export default function ChineseShippingPage() {
  const items = [
    ["FOB 港口", "宁波、上海、广州、深圳，或根据具体产品数据确认。"],
    ["样品寄送", "OE、数量和样品费用确认后，样品通常可通过快递寄送。"],
    ["批量出货", "纸箱和混合 SKU 订单通常走海运，紧急订单可评估空运。"],
    ["客户输入", "报价前需要目的港、收货要求，并根据货物实际体积和数量核实包装信息。"],
  ];

  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="物流出口"
        title="样品和批量订单的出口协调"
        description="物流信息按订单确认。产品页中的 FOB 港口字段用于帮助采购商规划询价。"
      />
      <div className="grid gap-5 md:grid-cols-2">
        {items.map(([title, text]) => (
          <div className="rounded-lg border border-border bg-white p-6" key={title}>
            <h2 className="text-xl font-semibold text-navy">{title}</h2>
            <p className="mt-3 text-muted">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
