import { ChineseSimplePage } from "@/components/sections/ChineseSimplePage";

export default function ChineseEcommerceSellersPage() {
  return (
    <ChineseSimplePage
      eyebrow="买家类型"
      title="面向电商卖家的快消汽配供应支持"
      description="围绕热销 SKU、条码贴纸、包装和样品确认，为电商上架前的采购决策提供信息。"
      points={["快消 SKU 选择", "条码与贴纸讨论", "基于样品的上架准备"]}
    />
  );
}
