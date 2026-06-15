import { SectionHeader } from "@/components/common/SectionHeader";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Privacy",
  description: "Privacy notes for RFQ and contact form submissions.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="Privacy"
        title="RFQ data is used to respond to sourcing inquiries"
        description="Company, contact, country, product, and message details are collected only to process RFQs and sales communication. Replace this page with a lawyer-reviewed policy before public launch."
      />
    </div>
  );
}
