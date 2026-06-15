import { SectionHeader } from "@/components/common/SectionHeader";
import { ContactMiniForm } from "@/components/forms/ContactMiniForm";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact Details",
  description:
    "Contact us by email, phone, WeChat, or WhatsApp for automotive filters, wiper blades, OE lists, packing, and sample terms.",
  path: "/rfq",
});

export default function RfqPage() {
  return (
    <div className="industrial-shell grid gap-10 py-12 lg:grid-cols-[0.8fr_1.2fr]">
      <div>
        <SectionHeader
          eyebrow="RFQ"
          title="Send your sourcing details through direct contact"
          description="Online form collection is paused while this site is temporarily hosted as a static GitHub page. Please contact us by email, phone, WeChat, or WhatsApp."
        />
        <div className="rounded-lg border border-border bg-white p-5 text-sm leading-7 text-muted">
          <p>
            For product lists, photos, and OE spreadsheets, email is preferred
            so matching and quotation details can be checked clearly.
          </p>
        </div>
      </div>
      <ContactMiniForm />
    </div>
  );
}
