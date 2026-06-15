import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { blogPosts } from "@/lib/blog";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Blog",
  description:
    "Practical sourcing guides for automotive filters, wiper blades, OE matching, packing, and mixed-SKU trial orders.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="Resources"
        title="Automotive aftermarket sourcing guides"
        description="Short, practical articles for importers, distributors, wholesalers, e-commerce sellers, and repair chain buyers."
      />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts.map((post) => (
          <Link
            className="rounded-lg border border-border bg-white p-6 shadow-sm hover:-translate-y-0.5 hover:shadow-md"
            href={`/blog/${post.slug}`}
            key={post.slug}
          >
            <h2 className="text-xl font-semibold leading-tight text-navy">
              {post.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted">
              {post.description}
            </p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent-blue">
              Read guide
              <ArrowRight className="h-4 w-4" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
