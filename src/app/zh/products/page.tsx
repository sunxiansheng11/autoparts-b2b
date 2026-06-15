import { SectionHeader } from "@/components/common/SectionHeader";
import { ProductSearch } from "@/components/product/ProductSearch";
import { CategoryCards } from "@/components/sections/CategoryCards";
import { getCategories } from "@/lib/categories";
import { getPublishedProducts } from "@/lib/products";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "产品中心",
  description: "按分类、OE 号、零件号和车型应用搜索汽车滤芯、雨刷片及快消汽配产品。",
  path: "/zh/products",
});

export default function ChineseProductsPage() {
  const categories = getCategories();
  const products = getPublishedProducts();

  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="产品中心"
        title="搜索汽车滤芯、雨刷片和快消汽配"
        description="支持按 OE 号、零件号、车型应用和供应商参考号搜索。所有产品卡片都从本地 CSV 数据生成。"
      />
      <CategoryCards categories={categories} locale="zh" />
      <div className="mt-12">
        <ProductSearch categories={categories} locale="zh" products={products} />
      </div>
    </div>
  );
}
