import { Suspense } from "react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { RfqForm } from "@/components/forms/RfqForm";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "发送询盘",
  description: "提交汽车滤芯、雨刷片、OE 清单、混合 SKU 试单、包装和样品条款询盘。",
  path: "/zh/rfq",
});

export default function ChineseRfqPage() {
  return (
    <div className="industrial-shell grid gap-10 py-12 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <SectionHeader
          eyebrow="RFQ 询盘"
          title="发送您的汽车配件采购需求"
          description="请提供 OE 号、数量、目的港和包装要求。我们通常会在工作日 24 小时内回复。"
        />
        <div className="rounded-lg border border-border bg-white p-5 text-sm leading-7 text-muted">
          <p>上传文件功能预留在下一阶段。当前可先粘贴 OE 清单，或提交后通过邮箱发送附件。</p>
        </div>
      </div>
      <Suspense>
        <RfqForm locale="zh" />
      </Suspense>
    </div>
  );
}
