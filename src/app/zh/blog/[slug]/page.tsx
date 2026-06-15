import Link from "next/link";
import { notFound } from "next/navigation";
import { SectionHeader } from "@/components/common/SectionHeader";
import { blogPosts, getBlogPost } from "@/lib/blog";
import { createMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return createMetadata({
    title: `${post.title} 中文版`,
    description: `中文版采购指南：${post.description}`,
    path: `/zh/blog/${post.slug}`,
  });
}

export default async function ChineseBlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <article className="industrial-shell py-12">
      <SectionHeader
        eyebrow="采购指南"
        title={post.title}
        description="这篇文章用于帮助 B2B 买家更快组织询盘信息，减少反复确认。"
      />
      <div className="max-w-3xl rounded-lg border border-border bg-white p-6 text-lg leading-8 text-muted">
        <p>
          采购汽车滤芯、雨刷片和快消汽配时，清晰的 RFQ 信息比零售式下单更重要。
          请尽量提供 OE 号、车型应用、数量、目的港、包装和样品要求。
        </p>
        <h2 className="mt-8 text-2xl font-semibold text-navy">询盘清单</h2>
        <ul className="mt-4 grid gap-3">
          {post.sections.map((section) => (
            <li className="border-l-2 border-accent-blue pl-4" key={section}>
              {section}
            </li>
          ))}
        </ul>
        <h2 className="mt-8 text-2xl font-semibold text-navy">RFQ 信息表</h2>
        <div className="table-scroll mt-4">
          <table className="min-w-[560px] w-full text-left text-sm">
            <tbody>
              {[
                ["OE / 零件号", "粘贴参考号或发送产品照片"],
                ["数量", "试单数量、装箱数量或年度需求"],
                ["包装", "中性、定制彩盒、散装或暂不确定"],
                ["物流", "目的港和期望运输方式"],
              ].map(([label, value]) => (
                <tr className="border-b border-border" key={label}>
                  <th className="bg-background px-4 py-3 text-navy">{label}</th>
                  <td className="px-4 py-3">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Link
          className="mt-8 inline-flex rounded-md bg-accent-orange px-5 py-3 text-base font-semibold text-white"
          href="/zh/contact"
        >
          联系我们
        </Link>
      </div>
    </article>
  );
}
