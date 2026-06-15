import Link from "next/link";
import { SectionHeader } from "@/components/common/SectionHeader";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Wiper Blade Buying Guide",
  description:
    "A practical guide for selecting flat, hybrid, conventional, and rear wiper blades for aftermarket programs.",
  path: "/resources/wiper-blade-buying-guide",
});

export default function WiperBladeBuyingGuidePage() {
  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="Resource"
        title="Wiper blade buying guide"
        description="Confirm blade type, size mix, adapter requirements, packaging, sample terms, and carton planning before placing a mixed-SKU trial order."
      />
      <Link className="rounded-md bg-accent-orange px-5 py-3 font-semibold text-white" href="/contact">
        Contact wiper sourcing
      </Link>
    </div>
  );
}
