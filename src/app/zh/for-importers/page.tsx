import { ChineseSimplePage } from "@/components/sections/ChineseSimplePage";

export default function ChineseImportersPage() {
  return (
    <ChineseSimplePage
      eyebrow="买家类型"
      title="面向进口商的汽车配件采购支持"
      description="从 OE 清单匹配、混合 SKU 试单到 FOB 港口和包装协调，帮助进口商更快确认可采购产品。"
      points={["OE 清单匹配", "混合 SKU 试单规划", "FOB 港口与包装协调"]}
    />
  );
}
