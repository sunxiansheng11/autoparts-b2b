import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { blogPosts } from "@/lib/blog";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "采购文章",
  description: "汽车滤芯、雨刷片、OE 匹配、包装和混合 SKU 试单的采购指南。",
  path: "/zh/blog",
});

export default function ChineseBlogPage() {
  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="采购资源"
        title="汽车后市场采购指南"
        description="面向进口商、分销商、批发商、电商卖家和维修连锁采购的简明文章。"
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <Link
            className="rounded-lg border border-border bg-white p-6 shadow-sm hover:-translate-y-0.5 hover:shadow-md"
            href={`/zh/blog/${post.slug}`}
            key={post.slug}
          >
            <h2 className="text-xl font-semibold leading-tight text-navy">
              {post.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              {post.description}
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent-blue">
              阅读文章
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
