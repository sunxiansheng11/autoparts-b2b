import { SectionHeader } from "@/components/common/SectionHeader";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Shipping",
  description:
    "FOB China ports, samples by express, bulk shipment by sea or air, and destination port quotation requirements.",
  path: "/shipping",
});

export default function ShippingPage() {
  const items = [
    ["FOB ports", "Ningbo, Shanghai, Guangzhou, Shenzhen, or as confirmed by product data."],
    ["Samples", "Samples can usually move by express after OE, quantity, and sample cost confirmation."],
    ["Bulk shipment", "Sea freight is typical for cartons and mixed-SKU programs. Air freight can be reviewed for urgent orders."],
    ["Buyer input", "Destination port, consignee requirements, and packing plan are needed for practical quotation."],
  ];

  return (
    <div className="industrial-shell py-12">
      <SectionHeader
        eyebrow="Shipping"
        title="Export coordination for samples and bulk orders"
        description="Shipping details are confirmed case by case. Product pages show sample FOB port fields to support quotation planning."
      />
      <div className="grid gap-5 md:grid-cols-2">
        {items.map(([title, text]) => (
          <div className="rounded-lg border border-border bg-white p-6" key={title}>
            <h2 className="text-xl font-semibold text-navy">{title}</h2>
            <p className="mt-3 text-muted">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
