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
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <article className="industrial-shell py-12">
      <SectionHeader
        eyebrow="Sourcing guide"
        title={post.title}
        description={post.description}
      />
      <div className="max-w-3xl rounded-lg border border-border bg-white p-6 text-lg leading-8 text-muted">
        <p>
          This guide is written for B2B buyers who need fast, specific
          communication with automotive parts suppliers. It avoids retail
          checkout language and focuses on RFQ inputs that make quotation work
          faster.
        </p>
        <h2 className="mt-8 text-2xl font-semibold text-navy">Checklist</h2>
        <ul className="mt-4 grid gap-3">
          {post.sections.map((section) => (
            <li className="border-l-2 border-accent-blue pl-4" key={section}>
              {section}
            </li>
          ))}
        </ul>
        <h2 className="mt-8 text-2xl font-semibold text-navy">
          RFQ summary table
        </h2>
        <div className="table-scroll mt-4">
          <table className="min-w-[560px] w-full text-left text-sm">
            <tbody>
              {[
                ["OE / part numbers", "Paste references or send photos"],
                ["Quantity", "Trial order, carton quantity, or annual demand"],
                ["Packing", "Neutral, custom color box, bulk, or not sure"],
                ["Logistics", "Destination port and preferred shipment mode"],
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
          href="/contact"
        >
          Contact Us
        </Link>
      </div>
    </article>
  );
}
