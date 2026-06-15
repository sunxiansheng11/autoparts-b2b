import { ChineseSimplePage } from "@/components/sections/ChineseSimplePage";

export default function ChineseDistributorsPage() {
  return (
    <ChineseSimplePage
      eyebrow="买家类型"
      title="面向分销商的产品线扩展支持"
      description="帮助分销商整理快消 SKU、确认包装方式并维护可持续更新的产品数据。"
      points={["产品线扩展", "中性包装或客户标签", "复购产品数据维护"]}
    />
  );
}
