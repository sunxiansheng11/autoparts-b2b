import Link from "next/link";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ContactMiniForm } from "@/components/forms/ContactMiniForm";

export function ChineseSimplePage({
  eyebrow,
  title,
  description,
  points,
}: {
  eyebrow: string;
  title: string;
  description: string;
  points: string[];
}) {
  return (
    <div className="industrial-shell grid gap-10 py-12 lg:grid-cols-[1fr_360px]">
      <div>
        <SectionHeader eyebrow={eyebrow} title={title} description={description} />
        <div className="grid gap-4">
          {points.map((point) => (
            <div className="rounded-lg border border-border bg-white p-5" key={point}>
              <p className="text-muted">{point}</p>
            </div>
          ))}
        </div>
        <Link
          className="mt-8 inline-flex rounded-md bg-accent-orange px-5 py-3 font-semibold text-white"
          href="/zh/contact"
        >
          联系我们
        </Link>
      </div>
      <ContactMiniForm locale="zh" />
    </div>
  );
}
