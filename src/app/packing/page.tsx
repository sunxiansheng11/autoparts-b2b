import { PackageCheck } from "lucide-react";
import { SectionHeader } from "@/components/common/SectionHeader";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Packing Options",
  description:
    "Neutral packing, custom color box, carton label, mixed-SKU carton, barcode, sticker, and pallet support notes.",
  path: "/packing",
});

const options = [
  "Neutral packing",
  "Custom color box",
  "Carton label",
  "Mixed-SKU carton",
  "Barcode / sticker support if available",
  "Pallet option if available",
];

export default function PackingPage() {
  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="Packing"
        title="Packing choices for trial orders and repeat shipments"
        description="Packing is confirmed after product, quantity, artwork, label, and carton planning. Placeholder areas can be replaced with real packing photos later."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {options.map((option) => (
          <div className="rounded-lg border border-border bg-white p-6" key={option}>
            <PackageCheck className="h-7 w-7 text-accent-blue" />
            <h2 className="mt-4 font-semibold text-navy">{option}</h2>
            <div className="mt-5 aspect-[4/3] rounded-md border border-dashed border-border bg-background" />
          </div>
        ))}
      </div>
    </div>
  );
}
