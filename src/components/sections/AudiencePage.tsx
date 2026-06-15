import Link from "next/link";
import { SectionHeader } from "@/components/common/SectionHeader";

export function AudiencePage({
  audience,
  points,
}: {
  audience: string;
  points: string[];
}) {
  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="Buyer segment"
        title={`Automotive parts sourcing for ${audience}`}
        description="This page is reserved for segment-specific SEO and contact copy. Replace or expand it as real sales positioning becomes clearer."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {points.map((point) => (
          <div className="rounded-lg border border-border bg-white p-6" key={point}>
              <h2 className="font-semibold text-navy">{point}</h2>
              <p className="mt-3 text-sm leading-7 text-muted">
              Confirm details directly so the quotation can reflect OE,
              quantity, packing, and shipment requirements.
            </p>
          </div>
        ))}
      </div>
      <Link
        className="mt-8 inline-flex rounded-md bg-accent-orange px-5 py-3 font-semibold text-white"
        href="/contact"
      >
        Contact Us
      </Link>
    </div>
  );
}
