import Link from "next/link";
import { SectionHeader } from "@/components/common/SectionHeader";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Automotive Filter Sourcing Guide",
  description:
    "A practical guide for sourcing oil filters, fuel filters, air filters, and cabin filters by OE reference.",
  path: "/resources/automotive-filter-sourcing-guide",
});

export default function AutomotiveFilterSourcingGuidePage() {
  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="Resource"
        title="Automotive filter sourcing guide"
        description="Start with OE numbers, application, dimensions, target quantity, destination port, and packing preference. Confirm samples and carton details before scaling repeat orders."
      />
      <Link className="rounded-md bg-accent-orange px-5 py-3 font-semibold text-white" href="/contact">
        Contact filter sourcing
      </Link>
    </div>
  );
}
