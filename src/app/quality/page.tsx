import { SectionHeader } from "@/components/common/SectionHeader";
import { QualityHighlights } from "@/components/sections/QualityHighlights";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Quality Process",
  description:
    "Supplier screening, sample checking, dimension verification, packing inspection, and pre-shipment photo confirmation.",
  path: "/quality",
});

export default function QualityPage() {
  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="Quality"
        title="Practical quality checks for B2B sourcing"
        description="We avoid unrealistic zero-defect promises. The process is built around verification, documentation, and clear buyer confirmation before shipment."
      />
      <QualityHighlights />
    </div>
  );
}
