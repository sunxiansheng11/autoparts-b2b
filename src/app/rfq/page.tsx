import { Suspense } from "react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { RfqForm } from "@/components/forms/RfqForm";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Send RFQ",
  description:
    "Submit an RFQ for automotive filters, wiper blades, OE lists, mixed-SKU trial orders, packing, and sample terms.",
  path: "/rfq",
});

export default function RfqPage() {
  return (
    <div className="industrial-shell grid gap-10 py-12 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <SectionHeader
          eyebrow="RFQ"
          title="Send your automotive parts inquiry"
          description="Share OE numbers, quantities, destination port, and packing requirements. We usually reply within 24 hours on business days."
        />
        <div className="rounded-lg border border-border bg-white p-5 text-sm leading-7 text-muted">
          <p>
            Upload fields are reserved for the next phase. For now, paste OE
            lists or email files to sales after submitting the form.
          </p>
        </div>
      </div>
      <Suspense>
        <RfqForm />
      </Suspense>
    </div>
  );
}
