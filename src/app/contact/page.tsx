import { SectionHeader } from "@/components/common/SectionHeader";
import { ContactMiniForm } from "@/components/forms/ContactMiniForm";
import { siteConfig } from "@/lib/site";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Contact Autoflow Parts for automotive filters, wiper blades, OE matching, and sourcing support.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="industrial-shell grid gap-10 py-12 lg:grid-cols-[1fr_360px]">
      <div>
        <SectionHeader
          eyebrow="Contact"
          title="Send product lists, OE numbers, and packing requirements"
          description="The site is temporarily hosted as a static GitHub page, so online form collection is paused. Please contact us by email, phone, WeChat, or WhatsApp."
        />
        <dl className="grid gap-4 rounded-lg border border-border bg-white p-6">
          {[
            ["Company", siteConfig.companyName],
            ["Business email", siteConfig.salesEmail],
            ["Phone", siteConfig.phone],
            ["WeChat", siteConfig.wechat],
            ["WhatsApp", siteConfig.whatsapp],
            ["Service location", siteConfig.serviceLocation],
            ["Working hours", siteConfig.workingHours],
          ].map(([label, value]) => (
            <div className="grid gap-1 md:grid-cols-[180px_1fr]" key={label}>
              <dt className="font-semibold text-navy">{label}</dt>
              <dd className="text-muted">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <ContactMiniForm />
    </div>
  );
}
